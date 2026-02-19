package com.app.usermanagement.service;

import com.app.usermanagement.dto.request.CreateOrderRequest;
import com.app.usermanagement.dto.response.OrderResponse;
import com.app.usermanagement.entity.Order;
import com.app.usermanagement.entity.User;
import com.app.usermanagement.exception.ResourceNotFoundException;
import com.app.usermanagement.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final UserService userService;

    @Override
    @Transactional
    public OrderResponse createOrder(String userEmail, CreateOrderRequest request) {
        User user = userService.getEntityByEmail(userEmail);
        Order order = Order.builder()
                .totalAmount(request.getTotalAmount())
                .status(request.getStatus())
                .user(user)
                .build();
        order = orderRepository.save(order);
        return toResponse(order);
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderResponse> getOrdersByUser(String userEmail) {
        User user = userService.getEntityByEmail(userEmail);
        return orderRepository.findAllByUserIdOrderByCreatedAtDesc(user.getId()).stream()
                .map(OrderServiceImpl::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public OrderResponse getOrderByIdAndUser(Long orderId, String userEmail) {
        User user = userService.getEntityByEmail(userEmail);
        Order order = orderRepository.findByIdAndUserId(orderId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Order", "id", orderId));
        return toResponse(order);
    }

    private static OrderResponse toResponse(Order order) {
        return OrderResponse.builder()
                .id(order.getId())
                .totalAmount(order.getTotalAmount())
                .status(order.getStatus())
                .createdAt(order.getCreatedAt())
                .build();
    }
}
