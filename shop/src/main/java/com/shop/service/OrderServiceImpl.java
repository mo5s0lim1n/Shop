package com.shop.service;

import com.shop.dto.request.CheckoutRequest;
import com.shop.dto.response.OrderItemResponse;
import com.shop.dto.response.OrderResponse;
import com.shop.entity.Address;
import com.shop.entity.Cart;
import com.shop.entity.CartItem;
import com.shop.entity.Order;
import com.shop.entity.OrderItem;
import com.shop.enums.OrderStatus;
import com.shop.entity.Product;
import com.shop.entity.User;
import com.shop.exception.ResourceNotFoundException;
import com.shop.repository.AddressRepository;
import com.shop.repository.CartRepository;
import com.shop.repository.OrderRepository;
import com.shop.repository.ProductRepository;
import com.shop.repository.UserRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final AddressRepository addressRepository;
    private final CartRepository cartRepository;
    private final ProductRepository productRepository;

    public OrderServiceImpl(
            OrderRepository orderRepository,
            UserRepository userRepository,
            AddressRepository addressRepository,
            CartRepository cartRepository,
            ProductRepository productRepository
    ) {
        this.orderRepository = orderRepository;
        this.userRepository = userRepository;
        this.addressRepository = addressRepository;
        this.cartRepository = cartRepository;
        this.productRepository = productRepository;
    }

    @Override
    @Transactional
    public OrderResponse checkout(
            Long userId,
            CheckoutRequest request
    ) {

        // 1. Check User
        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "User not found with id: " + userId
                        )
                );

        // 2. Check Address Ownership
        Address address = addressRepository
                .findByIdAndUser_Id(request.getAddressId(), userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Address not found for this user"
                        )
                );

        // 3. Check Recipient Phone
        if (user.getPhone() == null || user.getPhone().isBlank()) {
            throw new IllegalArgumentException(
                    "User phone number is required for checkout"
            );
        }

        // 4. Get Cart With Pessimistic Lock
        Cart cart = cartRepository.findByUserIdWithLock(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Cart not found for user id: " + userId
                        )
                );

        // 5. Check Cart Is Not Empty
        if (cart.getItems().isEmpty()) {
            throw new IllegalArgumentException(
                    "Cannot checkout an empty cart"
            );
        }

        // 6. Sort Product IDs to reduce deadlock risk
        List<Long> productIds = cart.getItems()
                .stream()
                .map(item -> item.getProduct().getId())
                .sorted()
                .toList();

        // 7. Lock Products
        Map<Long, Product> lockedProducts = new HashMap<>();

        for (Long productId : productIds) {

            Product product = productRepository
                    .findByIdWithLock(productId)
                    .orElseThrow(() ->
                            new ResourceNotFoundException(
                                    "Product not found with id: " + productId
                            )
                    );

            lockedProducts.put(productId, product);
        }

        // 8. Create New Order
        Order order = new Order();

        order.setUser(user);
        order.setStatus(OrderStatus.PENDING);

        // Shipping Address Snapshot
        order.setRecipientName(
                user.getFirstName() + " " + user.getLastName()
        );

        order.setRecipientPhone(user.getPhone());

        order.setShippingCity(address.getCity());
        order.setShippingStreet(address.getStreet());
        order.setShippingBuilding(address.getBuildingNumber());
        order.setShippingApartment(address.getApartmentNumber());

        order.setItems(new ArrayList<>());

        BigDecimal totalAmount = BigDecimal.ZERO;

        // 9. Process Cart Items
        for (CartItem cartItem : cart.getItems()) {

            Product product = lockedProducts.get(
                    cartItem.getProduct().getId()
            );

            // Check Product Active
            if (!product.isActive()) {
                throw new IllegalArgumentException(
                        "Product is inactive: " + product.getName()
                );
            }

            // Check Category Active
            if (!product.getCategory().isActive()) {
                throw new IllegalArgumentException(
                        "Product category is inactive: "
                                + product.getName()
                );
            }

            // Check Stock
            if (cartItem.getQuantity() > product.getStockQuantity()) {
                throw new IllegalArgumentException(
                        "Insufficient stock for product: "
                                + product.getName()
                );
            }

            // Calculate Subtotal
            BigDecimal subtotal = product.getPrice()
                    .multiply(
                            BigDecimal.valueOf(cartItem.getQuantity())
                    );

            totalAmount = totalAmount.add(subtotal);

            // Create OrderItem
            OrderItem orderItem = new OrderItem();

            orderItem.setOrder(order);
            orderItem.setProduct(product);
            orderItem.setUnitPrice(product.getPrice());
            orderItem.setQuantity(cartItem.getQuantity());

            order.getItems().add(orderItem);

            // Deduct Stock
            product.setStockQuantity(
                    product.getStockQuantity() - cartItem.getQuantity()
            );
        }

        // 10. Set Order Total
        order.setTotalAmount(totalAmount);

        // 11. Save Order and OrderItems
        Order savedOrder = orderRepository.save(order);

        // 12. Clear Cart
        cart.getItems().clear();

        // 13. Return Response
        return mapToResponse(savedOrder);
    }

    @Override
    @Transactional(readOnly = true)
    public OrderResponse getOrderById(
            Long userId,
            Long orderId
    ) {

        Order order = orderRepository
                .findByIdAndUser_Id(orderId, userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Order not found with id: " + orderId
                        )
                );

        return mapToResponse(order);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<OrderResponse> getUserOrders(
            Long userId,
            Pageable pageable
    ) {

        if (!userRepository.existsById(userId)) {
            throw new ResourceNotFoundException(
                    "User not found with id: " + userId
            );
        }

        Page<Order> orders = orderRepository
                .findAllByUser_Id(userId, pageable);

        return orders.map(this::mapToResponse);
    }

    // Manual Mapping
    private OrderResponse mapToResponse(Order order) {

        OrderResponse response = new OrderResponse();

        response.setId(order.getId());
        response.setUserId(order.getUser().getId());
        response.setTotalAmount(order.getTotalAmount());
        response.setStatus(order.getStatus());

        response.setRecipientName(order.getRecipientName());
        response.setRecipientPhone(order.getRecipientPhone());

        response.setShippingCity(order.getShippingCity());
        response.setShippingStreet(order.getShippingStreet());
        response.setShippingBuilding(order.getShippingBuilding());
        response.setShippingApartment(order.getShippingApartment());

        List<OrderItemResponse> itemResponses = new ArrayList<>();

        for (OrderItem item : order.getItems()) {

            Product product = item.getProduct();

            OrderItemResponse itemResponse = new OrderItemResponse();

            itemResponse.setId(item.getId());
            itemResponse.setProductId(product.getId());
            itemResponse.setProductName(product.getName());
            itemResponse.setSku(product.getSku());
            itemResponse.setUnitPrice(item.getUnitPrice());
            itemResponse.setQuantity(item.getQuantity());

            BigDecimal subtotal = item.getUnitPrice()
                    .multiply(BigDecimal.valueOf(item.getQuantity()));

            itemResponse.setSubtotal(subtotal);
            itemResponse.setImageUrl(product.getImageUrl());

            itemResponses.add(itemResponse);
        }

        response.setItems(itemResponses);

        return response;
    }
}
