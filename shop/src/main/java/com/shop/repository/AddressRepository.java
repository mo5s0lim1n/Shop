package com.shop.repository;

import com.shop.entity.Address;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface AddressRepository extends JpaRepository<Address, Long> {

    Page<Address> findAllByUser_Id(Long userId, Pageable pageable);

    boolean existsByIdAndUser_Id(Long id, Long userId);
    Optional<Address> findByIdAndUser_Id(
            Long addressId,
            Long userId
    );
}

