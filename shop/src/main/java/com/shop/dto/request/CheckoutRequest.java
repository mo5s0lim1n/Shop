package com.shop.dto.request;

import lombok.Getter;
import lombok.Setter;
import jakarta.validation.constraints.NotNull;

@Getter
@Setter
public class CheckoutRequest {

    @NotNull(message = "Address ID is required")
    private Long addressId;

}
