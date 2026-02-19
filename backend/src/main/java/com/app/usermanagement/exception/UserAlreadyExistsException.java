package com.app.usermanagement.exception;

public class UserAlreadyExistsException extends RuntimeException {

    public UserAlreadyExistsException(String message) {
        super(message);
    }

    public static UserAlreadyExistsException forEmail(String email) {
        return new UserAlreadyExistsException("User already exists with email: " + email);
    }
}
