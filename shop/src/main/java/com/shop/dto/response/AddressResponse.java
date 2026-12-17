package com.shop.dto.response;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AddressResponse {

    private Long id;

    private Long userId;

    private String city;

    private String street;

    private String buildingNumber;

    private String apartmentNumber;
}
