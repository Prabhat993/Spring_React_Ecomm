package com.telusko.SpringEcommerce.model.dto;

import java.math.BigDecimal;

public record OrderItemResponse(
        String productname,
        int quantity,
        BigDecimal subTotal
) {
}
