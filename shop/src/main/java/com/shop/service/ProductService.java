package com.shop.service;


import com.shop.dto.request.ProductRequest;
import com.shop.dto.response.ProductResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.List;

public interface ProductService {

    ProductResponse createProduct(ProductRequest request);

    ProductResponse getProductById(Long id);

    Page<ProductResponse> getAllProducts(Pageable pageable);

    ProductResponse updateProduct(Long id, ProductRequest request);

    void deactivateProduct(Long id);

    void activateProduct(Long id);

    Page<ProductResponse> getAllProductsForManagement(Pageable pageable);
}

