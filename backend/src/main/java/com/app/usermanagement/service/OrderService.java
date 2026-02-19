package com.app.usermanagement.service;

import com.app.usermanagement.dto.request.CreateOrderRequest;
import com.app.usermanagement.dto.response.OrderResponse;

import java.util.List;

public interface OrderService {

    OrderResponse createOrder(String userEmail, CreateOrderRequest request);

    List<OrderResponse> getOrdersByUser(String userEmail);

    OrderResponse getOrderByIdAndUser(Long orderId, String userEmail);
}
