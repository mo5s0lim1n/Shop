
package com.shop.entity;

import com.shop.enums.UserRole;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "first_name", nullable = false, length = 100)
    private String firstName;

    @Column(name = "last_name", nullable = false, length = 100)
    private String lastName;

    @Column(nullable = false, unique = true, length = 150)
    private String email;

    @Column(name = "password_hash", length = 255)
    private String passwordHash;

    @Column(length = 20)
    private String phone;

    @Enumerated(EnumType.STRING)
    @Column(name = "role", nullable = false, length = 20)
    private UserRole role = UserRole.CUSTOMER;

//    @OneToMany(mappedBy = "user", fetch = FetchType.LAZY)
//    private List<Address> addresses = new ArrayList<>();
//
//    @OneToOne(mappedBy = "user", fetch = FetchType.LAZY)
//    private Cart cart;
//
//    @OneToMany(mappedBy = "user", fetch = FetchType.LAZY)
//    private List<Order> orders = new ArrayList<>();
}
