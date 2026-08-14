package com.hms.service;

import java.time.LocalDateTime;
import java.util.Random;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.hms.dto.ForgotPasswordRequest;
import com.hms.dto.LoginRequest;
import com.hms.dto.LoginResponse;
import com.hms.dto.ResetPasswordRequest;
import com.hms.entity.User;
import com.hms.exception.ResourceNotFoundException;
import com.hms.repository.UserRepository;
import com.hms.security.jwt.JwtService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final AuthenticationManager authenticationManager;

    private final UserRepository userRepository;

    private final JwtService jwtService;

    private final PasswordEncoder passwordEncoder;

    private final EmailService emailService;


    // =========================================================
    // LOGIN
    // =========================================================

    @Override
    public LoginResponse login(LoginRequest request) {

        System.out.println("========== LOGIN START ==========");
        System.out.println("Email: " + request.getEmail());

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );

        System.out.println("Authentication Successful");

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Invalid Email or Password"
                        )
                );

        System.out.println("User Found: " + user.getEmail());

        String token = jwtService.generateToken(user);

        LoginResponse response = new LoginResponse();

        response.setToken(token);
        response.setUserId(user.getUserId());
        response.setFullName(user.getFullName());
        response.setEmail(user.getEmail());
        response.setRole(user.getRole());

        return response;
    }


    // =========================================================
    // FORGOT PASSWORD
    // =========================================================

    @Override
    public void forgotPassword(
            ForgotPasswordRequest request) {

        System.out.println(
                "========== FORGOT PASSWORD =========="
        );

        System.out.println(
                "Email: " + request.getEmail()
        );

        User user = userRepository
                .findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "User not found with this email."
                        )
                );


        // Generate 6 digit OTP
        String otp = String.format(
                "%06d",
                new Random().nextInt(1000000)
        );

        System.out.println(
                "Generated OTP: " + otp
        );


        // Save OTP
        user.setResetOtp(otp);


        // OTP valid for 10 minutes
        user.setResetOtpExpiry(
                LocalDateTime.now().plusMinutes(10)
        );


        userRepository.save(user);


        // Send OTP email
        emailService.sendOtpEmail(
                user.getEmail(),
                otp
        );


        System.out.println(
                "OTP sent successfully to "
                + user.getEmail()
        );
    }


    // =========================================================
    // RESET PASSWORD
    // =========================================================

    @Override
    public void resetPassword(
            ResetPasswordRequest request) {

        System.out.println(
                "========== RESET PASSWORD =========="
        );


        User user = userRepository
                .findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "User not found."
                        )
                );


        // Check OTP exists
        if (user.getResetOtp() == null) {

            throw new RuntimeException(
                    "No OTP found. Please request a new OTP."
            );
        }


        // Check OTP
        if (!user.getResetOtp()
                .equals(request.getOtp())) {

            throw new RuntimeException(
                    "Invalid OTP."
            );
        }


        // Check OTP expiry
        if (user.getResetOtpExpiry() == null
                || user.getResetOtpExpiry()
                        .isBefore(LocalDateTime.now())) {

            throw new RuntimeException(
                    "OTP has expired. Please request a new OTP."
            );
        }


        // Check new password
        if (request.getNewPassword() == null
                || request.getNewPassword()
                        .trim()
                        .isEmpty()) {

            throw new RuntimeException(
                    "New password cannot be empty."
            );
        }


        // Encrypt new password
        user.setPassword(
                passwordEncoder.encode(
                        request.getNewPassword()
                )
        );


        // Remove OTP after successful reset
        user.setResetOtp(null);

        user.setResetOtpExpiry(null);


        // Save updated user
        userRepository.save(user);


        System.out.println(
                "Password reset successfully."
        );
    }
}