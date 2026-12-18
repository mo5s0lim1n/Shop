//
//package com.shop.config;
//
//import org.springframework.context.annotation.Bean;
//import org.springframework.context.annotation.Configuration;
//import org.springframework.http.HttpMethod;
//import org.springframework.security.config.Customizer;
//import org.springframework.security.config.annotation.web.builders.HttpSecurity;
//import org.springframework.security.core.userdetails.User;
//import org.springframework.security.core.userdetails.UserDetails;
//import org.springframework.security.core.userdetails.UserDetailsService;
//import org.springframework.security.provisioning.InMemoryUserDetailsManager;
//import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
//import org.springframework.security.crypto.password.PasswordEncoder;
//import org.springframework.security.web.SecurityFilterChain;
//
//@Configuration
//public class SecurityConfig {
//
//    @Bean
//    public UserDetailsService userDetailsService() {
//
//        UserDetails admin = User.builder()
//                .username("admin")
//                .password(passwordEncoder().encode("admin123"))
//                .roles("ADMIN")
//                .build();
//
//        UserDetails customer = User.builder()
//                .username("customer")
//                .password(passwordEncoder().encode("customer123"))
//                .roles("CUSTOMER")
//                .build();
//
//        return new InMemoryUserDetailsManager(admin, customer);
//    }
//
//    @Bean
//    public PasswordEncoder passwordEncoder() {
//        return new BCryptPasswordEncoder();
//    }
//
//    @Bean
//    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
//
//        http
//                .csrf(csrf -> csrf.disable())
//                .cors(Customizer.withDefaults())
//
//                .authorizeHttpRequests(auth -> auth
//
//                        // Products
//                        .requestMatchers(HttpMethod.GET, "/api/products/management")
//                        .hasRole("ADMIN")
//
//                        .requestMatchers(HttpMethod.GET, "/api/products/**")
//                        .hasAnyRole("ADMIN", "CUSTOMER")
//
//                        .requestMatchers("/api/products/**")
//                        .hasRole("ADMIN")
//
//                        // Categories
//                        .requestMatchers(HttpMethod.GET, "/api/categories/**")
//                        .hasAnyRole("ADMIN", "CUSTOMER")
//
//                        .requestMatchers("/api/categories/**")
//                        .hasRole("ADMIN")
//
//                        // Cart
//                        .requestMatchers("/api/users/*/cart/**")
//                        .hasAnyRole("ADMIN", "CUSTOMER")
//
//                        // Addresses
//                        .requestMatchers("/api/users/*/addresses/**")
//                        .hasAnyRole("ADMIN", "CUSTOMER")
//
//                        // Orders
//                        .requestMatchers("/api/users/*/orders/**")
//                        .hasAnyRole("ADMIN", "CUSTOMER")
//
//                        // Users
//                        .requestMatchers("/api/users/**")
//                        .hasRole("ADMIN")
//
//                        // Any other request
//                        .anyRequest().authenticated()
//                )
//
//                .httpBasic(Customizer.withDefaults());
//
//        return http.build();
//    }
//}
