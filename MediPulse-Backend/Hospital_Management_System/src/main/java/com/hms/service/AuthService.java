package com.hms.service;

import com.hms.dto.ForgotPasswordRequest;
import com.hms.dto.LoginRequest;
import com.hms.dto.LoginResponse;
import com.hms.dto.ResetPasswordRequest;

public interface AuthService {

    // Login
    LoginResponse login(LoginRequest request);

    // Forgot Password
    void forgotPassword(ForgotPasswordRequest request);

    // Reset Password
    void resetPassword(ResetPasswordRequest request);
}