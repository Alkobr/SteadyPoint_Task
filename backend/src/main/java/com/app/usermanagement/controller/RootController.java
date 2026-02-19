package com.app.usermanagement.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class RootController {

    @GetMapping("/")
    public ResponseEntity<Map<String, String>> root() {
        return ResponseEntity.ok(Map.of(
                "message", "User & Order Management API",
                "health", "http://localhost:8080/api/health",
                "docs", "POST /api/auth/register, POST /api/auth/login, GET /api/users/me, GET/POST /api/orders"
        ));
    }
}
