package com.hms.dto;


import com.hms.enums.Role;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

import lombok.Getter;
import lombok.Setter;



@Getter
@Setter
public class UserRequest {


    @NotBlank(message = "Full Name is required")
    private String fullName;



    @Email(message = "Invalid Email")
    @NotBlank(message = "Email is required")
    private String email;



    /*
     * Password is optional during update.
     * Service layer will validate password during creation.
     */
    private String password;



    @Pattern(
        regexp = "^[6-9]\\d{9}$",
        message = "Invalid Mobile Number"
    )
    private String mobile;



    private String address;



    @NotNull(message = "Role is required")
    private Role role;


}