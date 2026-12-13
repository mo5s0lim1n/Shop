package com.shop.service;

import com.shop.dto.request.CartItemRequest;
import com.shop.dto.request.CartItemUpdateRequest;
import com.shop.dto.response.CartResponse;

public interface CartService {

    CartResponse getCart(Long userId);

    CartResponse addItem(Long userId, CartItemRequest request);

    CartResponse updateItem(
            Long userId,
            Long itemId,
            CartItemUpdateRequest request
    );

    void removeItem(Long userId, Long itemId);

    void clearCart(Long userId);
}
