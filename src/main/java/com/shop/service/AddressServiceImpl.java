
package com.shop.service;

import com.shop.dto.request.AddressRequest;
import com.shop.dto.response.AddressResponse;

import com.shop.entity.Address;
import com.shop.entity.User;

import com.shop.exception.ResourceNotFoundException;

import com.shop.repository.AddressRepository;
import com.shop.repository.UserRepository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

@Service
public class AddressServiceImpl implements AddressService {

    private final AddressRepository addressRepository;
    private final UserRepository userRepository;

    public AddressServiceImpl(AddressRepository addressRepository, UserRepository userRepository) {
        this.addressRepository = addressRepository;
        this.userRepository = userRepository;
    }

    @Override
    public AddressResponse createAddress(Long userId, AddressRequest request) {

        // 1. Find User
        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found")
                );

        // 2. Create Address
        Address address = new Address();

        address.setUser(user);
        address.setCity(request.getCity());
        address.setStreet(request.getStreet());
        address.setBuildingNumber(request.getBuildingNumber());
        address.setApartmentNumber(request.getApartmentNumber());

        // 3. Save
        Address savedAddress = addressRepository.save(address);

        // 4. Convert to Response
        return mapToResponse(savedAddress);
    }

    @Override
    public AddressResponse getAddressById(Long userId, Long addressId) {

        Address address = addressRepository.findById(addressId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Address not found")
                );

        // Check Address Ownership
        if (!address.getUser().getId().equals(userId)) {
            throw new ResourceNotFoundException("Address not found");
        }

        return mapToResponse(address);
    }

    @Override
    public Page<AddressResponse> getUserAddresses(Long userId, int page, int size) {

        // 1. Check User
        if (!userRepository.existsById(userId)) {
            throw new ResourceNotFoundException("User not found");
        }

        // 2. Validate Pagination
        if (page < 0 || size <= 0 || size > 100) {
            throw new IllegalArgumentException(
                    "Invalid pagination parameters"
            );
        }

        // 3. Get Addresses
        return addressRepository
                .findAllByUser_Id(userId, PageRequest.of(page, size))
                .map(this::mapToResponse);
    }

    @Override
    public AddressResponse updateAddress(Long userId, Long addressId, AddressRequest request) {

        // 1. Find Address
        Address address = addressRepository.findById(addressId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Address not found")
                );

        // 2. Check Ownership
        if (!address.getUser().getId().equals(userId)) {
            throw new ResourceNotFoundException("Address not found");
        }

        // 3. Update Fields
        address.setCity(request.getCity());
        address.setStreet(request.getStreet());
        address.setBuildingNumber(request.getBuildingNumber());
        address.setApartmentNumber(request.getApartmentNumber());

        // 4. Save
        Address updatedAddress = addressRepository.save(address);

        // 5. Convert to Response
        return mapToResponse(updatedAddress);
    }

    @Override
    public void deleteAddress(Long userId, Long addressId) {

        // 1. Find Address
        Address address = addressRepository.findById(addressId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Address not found")
                );

        // 2. Check Ownership
        if (!address.getUser().getId().equals(userId)) {
            throw new ResourceNotFoundException("Address not found");
        }

        // 3. Delete
        addressRepository.delete(address);
    }

    private AddressResponse mapToResponse(Address address) {

        AddressResponse response = new AddressResponse();

        response.setId(address.getId());
        response.setUserId(address.getUser().getId());
        response.setCity(address.getCity());
        response.setStreet(address.getStreet());
        response.setBuildingNumber(address.getBuildingNumber());
        response.setApartmentNumber(address.getApartmentNumber());

        return response;
    }
}
