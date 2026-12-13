package com.shop.service;

import com.shop.dto.request.CartItemRequest;
import com.shop.dto.request.CartItemUpdateRequest;
import com.shop.dto.response.CartItemResponse;
import com.shop.dto.response.CartResponse;
import com.shop.entity.Cart;
import com.shop.entity.CartItem;
import com.shop.entity.Category;
import com.shop.entity.Product;
import com.shop.entity.User;
import com.shop.exception.ResourceNotFoundException;
import com.shop.repository.CartItemRepository;
import com.shop.repository.CartRepository;
import com.shop.repository.ProductRepository;
import com.shop.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Service
public class CartServiceImpl implements CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public CartServiceImpl(
            CartRepository cartRepository,
            CartItemRepository cartItemRepository,
            ProductRepository productRepository,
            UserRepository userRepository
    ) {
        this.cartRepository = cartRepository;
        this.cartItemRepository = cartItemRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    @Override
    @Transactional
    public CartResponse getCart(Long userId) {
        Cart cart = getOrCreateCart(userId);
        return mapToResponse(cart);
    }

    @Override
    @Transactional
    public CartResponse addItem(Long userId, CartItemRequest request) {

        Cart cart = getOrCreateCart(userId);

        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Product not found"));

        validateProduct(product);

        if (request.getQuantity() > product.getStockQuantity()) {
            throw new IllegalArgumentException(
                    "Requested quantity exceeds available stock");
        }

        CartItem cartItem = cartItemRepository
                .findByCart_IdAndProduct_Id(cart.getId(), product.getId())
                .orElse(null);

        if (cartItem != null) {

            int newQuantity = cartItem.getQuantity() + request.getQuantity();

            if (newQuantity > product.getStockQuantity()) {
                throw new IllegalArgumentException(
                        "Requested quantity exceeds available stock");
            }

            cartItem.setQuantity(newQuantity);

            cartItemRepository.save(cartItem);

        } else {

            cartItem = new CartItem();
            cartItem.setCart(cart);
            cartItem.setProduct(product);
            cartItem.setQuantity(request.getQuantity());

            cartItemRepository.save(cartItem);

            cart.getItems().add(cartItem);
        }

        return mapToResponse(cart);
    }

    @Override
    @Transactional
    public CartResponse updateItem(
            Long userId,
            Long itemId,
            CartItemUpdateRequest request
    ) {

        Cart cart = getOrCreateCart(userId);

        CartItem cartItem = cartItemRepository
                .findByIdAndCart_Id(itemId, cart.getId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Cart item not found"));

        Product product = cartItem.getProduct();

        validateProduct(product);

        if (request.getQuantity() > product.getStockQuantity()) {
            throw new IllegalArgumentException(
                    "Requested quantity exceeds available stock");
        }

        cartItem.setQuantity(request.getQuantity());

        cartItemRepository.save(cartItem);

        return mapToResponse(cart);
    }

    @Override
    @Transactional
    public void removeItem(Long userId, Long itemId) {

        Cart cart = getOrCreateCart(userId);

        CartItem cartItem = cartItemRepository
                .findByIdAndCart_Id(itemId, cart.getId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Cart item not found"));

        cart.getItems().remove(cartItem);
    }

    @Override
    @Transactional
    public void clearCart(Long userId) {

        Cart cart = getOrCreateCart(userId);

        cart.getItems().clear();
    }

    private Cart getOrCreateCart(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        return cartRepository.findByUser_Id(userId)
                .orElseGet(() -> {
                    Cart cart = new Cart();
                    cart.setUser(user);
                    return cartRepository.save(cart);
                });
    }

    private void validateProduct(Product product) {

        if (!product.isActive()) {
            throw new IllegalArgumentException("Product is inactive");
        }

        Category category = product.getCategory();

        if (!category.isActive()) {
            throw new IllegalArgumentException("Product category is inactive");
        }
    }

    private CartResponse mapToResponse(Cart cart) {

        CartResponse response = new CartResponse();

        response.setId(cart.getId());
        response.setUserId(cart.getUser().getId());

        List<CartItemResponse> items = new ArrayList<>();

        BigDecimal total = BigDecimal.ZERO;

        for (CartItem cartItem : cart.getItems()) {

            CartItemResponse itemResponse = mapToItemResponse(cartItem);

            items.add(itemResponse);

            total = total.add(itemResponse.getSubtotal());
        }

        response.setItems(items);
        response.setTotal(total);

        return response;
    }

    private CartItemResponse mapToItemResponse(CartItem cartItem) {

        Product product = cartItem.getProduct();

        CartItemResponse response = new CartItemResponse();

        response.setId(cartItem.getId());
        response.setProductId(product.getId());
        response.setProductName(product.getName());
        response.setSku(product.getSku());
        response.setPrice(product.getPrice());
        response.setQuantity(cartItem.getQuantity());

        BigDecimal subtotal = product.getPrice()
                .multiply(BigDecimal.valueOf(cartItem.getQuantity()));

        response.setSubtotal(subtotal);
        response.setImageUrl(product.getImageUrl());

        return response;
    }
}
