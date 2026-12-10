package com.shop.service;

import com.shop.dto.request.UserRequest;
import com.shop.dto.response.UserResponse;
import com.shop.entity.User;
import com.shop.enums.UserRole;
import com.shop.exception.DuplicateResourceException;
import com.shop.exception.ResourceNotFoundException;
import com.shop.repository.UserRepository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    public UserServiceImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public UserResponse createUser(UserRequest request) {

        // 1. Check Email uniqueness
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("Email already exists");
        }

        // 2. Create User Entity
        User user = new User();

        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());
        user.setRole(UserRole.CUSTOMER);

        // 3. Save
        User savedUser = userRepository.save(user);

        // 4. Convert Entity to Response
        return mapToResponse(savedUser);
    }

    @Override
    public UserResponse getUserById(Long id) {

        User user = userRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found")
                );

        return mapToResponse(user);
    }

    @Override
    public Page<UserResponse> getAllUsers(Pageable pageable) {

        return userRepository.findAll(pageable)
                .map(this::mapToResponse);
    }

    @Override
    public UserResponse updateUser(Long id, UserRequest request) {

        // 1. Find User
        User user = userRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found")
                );

        // 2. Check Email uniqueness
        boolean emailExists = userRepository
                .existsByEmailAndIdNot(request.getEmail(), id);

        if (emailExists) {
            throw new DuplicateResourceException("Email already exists");
        }

        // 3. Update fields
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());

        // 4. Save
        User updatedUser = userRepository.save(user);

        // 5. Convert to Response
        return mapToResponse(updatedUser);
    }

    private UserResponse mapToResponse(User user) {

        UserResponse response = new UserResponse();

        response.setId(user.getId());
        response.setFirstName(user.getFirstName());
        response.setLastName(user.getLastName());
        response.setEmail(user.getEmail());
        response.setPhone(user.getPhone());
        response.setRole(user.getRole().name());

        return response;
    }
}
