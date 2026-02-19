package com.app.usermanagement.service;

import com.app.usermanagement.dto.request.LoginRequest;
import com.app.usermanagement.dto.request.RegisterRequest;
import com.app.usermanagement.dto.response.AuthResponse;
import com.app.usermanagement.entity.User;
import com.app.usermanagement.enums.Role;
import com.app.usermanagement.exception.UserAlreadyExistsException;
import com.app.usermanagement.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final UserDetailsService userDetailsService;
    private final com.app.usermanagement.config.JwtConfig jwtConfig;

    @Override
    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw UserAlreadyExistsException.forEmail(request.getEmail());
        }

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.USER)
                .build();

        userRepository.save(user);

        var userDetails = userDetailsService.loadUserByUsername(user.getEmail());
        String token = jwtService.generateToken(userDetails);
        return AuthResponse.builder()
                .token(token)
                .type("Bearer")
                .expiresIn(jwtConfig.getExpiration())
                .build();
    }

    @Override
    public AuthResponse login(LoginRequest request) {
        var authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        String token = jwtService.generateToken((UserDetails) authentication.getPrincipal());
        return AuthResponse.builder()
                .token(token)
                .type("Bearer")
                .expiresIn(jwtConfig.getExpiration())
                .build();
    }
}
