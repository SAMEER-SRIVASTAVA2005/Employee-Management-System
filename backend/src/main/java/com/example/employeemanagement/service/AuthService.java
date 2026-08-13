package com.example.employeemanagement.service;

import com.example.employeemanagement.dto.request.LoginRequest;
import com.example.employeemanagement.dto.request.RegisterRequest;
import com.example.employeemanagement.dto.response.JwtResponse;
import com.example.employeemanagement.dto.response.MessageResponse;
import com.example.employeemanagement.dto.response.UserSummaryDto;

public interface AuthService {
    JwtResponse authenticateUser(LoginRequest loginRequest);
    MessageResponse registerUser(RegisterRequest registerRequest);
    UserSummaryDto getCurrentUser(String username);
}
