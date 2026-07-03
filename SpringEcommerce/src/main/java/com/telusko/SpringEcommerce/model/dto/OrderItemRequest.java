package com.telusko.SpringEcommerce.model.dto;

public record OrderItemRequest(
        int productId,
        int quantity

) {
}
