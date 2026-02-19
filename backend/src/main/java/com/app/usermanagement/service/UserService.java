package com.app.usermanagement.service;

import com.app.usermanagement.dto.response.UserProfileResponse;
import com.app.usermanagement.entity.User;

public interface UserService {

    UserProfileResponse getProfileByEmail(String email);

    User getEntityByEmail(String email);
}
