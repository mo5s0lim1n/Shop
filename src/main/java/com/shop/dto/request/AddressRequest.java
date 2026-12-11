package com.shop.dto.request;

import lombok.Getter;
import lombok.Setter;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Getter
@Setter
public class AddressRequest {

    @NotBlank(message = "City is required")
    @Size(max = 100)
    private String city;

    @NotBlank(message = "Street is required")
    @Size(max = 255)
    private String street;

    @Size(max = 30)
    private String buildingNumber;

    @Size(max = 30)
    private String apartmentNumber;

}
