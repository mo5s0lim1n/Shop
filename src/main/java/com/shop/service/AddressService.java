package com.shop.service;

import com.shop.dto.request.AddressRequest;
import com.shop.dto.response.AddressResponse;

import org.springframework.data.domain.Page;

public interface AddressService {

    AddressResponse createAddress(Long userId,AddressRequest request);

    AddressResponse getAddressById(Long userId, Long addressId);

    Page<AddressResponse> getUserAddresses(Long userId, int page, int size);

    AddressResponse updateAddress(Long userId, Long addressId, AddressRequest request);

    void deleteAddress(Long userId, Long addressId);
}
