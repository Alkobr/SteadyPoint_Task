package com.app.usermanagement.service;

import com.app.usermanagement.dto.request.LoginRequest;
import com.app.usermanagement.dto.request.RegisterRequest;
import com.app.usermanagement.dto.response.AuthResponse;

public interface AuthService {

    AuthResponse register(RegisterRequest request);

    AuthResponse login(LoginRequest request);
}
