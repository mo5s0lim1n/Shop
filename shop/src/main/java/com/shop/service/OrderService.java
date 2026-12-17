package com.shop.service;

import com.shop.dto.request.CheckoutRequest;
import com.shop.dto.response.OrderResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface OrderService {

    OrderResponse checkout(
            Long userId,
            CheckoutRequest request
    );

    OrderResponse getOrderById(
            Long userId,
            Long orderId
    );

    Page<OrderResponse> getUserOrders(
            Long userId,
            Pageable pageable
    );
}

