package com.shop.dto.response;

import com.shop.enums.OrderStatus;

import lombok.Getter;
import lombok.Setter;
import java.math.BigDecimal;
import java.util.List;


@Getter
@Setter
public class OrderResponse {

    private Long id;
    private Long userId;
    private BigDecimal totalAmount;
    private OrderStatus status;

    private String recipientName;
    private String recipientPhone;

    private String shippingCity;
    private String shippingStreet;
    private String shippingBuilding;
    private String shippingApartment;

    private List<OrderItemResponse> items;
}
