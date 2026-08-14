package com.hms.dto;


import java.time.LocalDate;

import com.hms.enums.BloodGroup;
import com.hms.enums.Gender;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

import lombok.Getter;
import lombok.Setter;



@Getter
@Setter
public class PatientRegistrationRequest {



    @NotBlank(message = "Full Name is required")
    private String fullName;



    @Email(message = "Invalid Email")
    @NotBlank(message = "Email is required")
    private String email;



    /*
     * Password is optional during update.
     * Required only when creating a new patient.
     */
    private String password;



    @Pattern(
        regexp = "^[6-9]\\d{9}$",
        message = "Invalid Mobile Number"
    )
    private String mobile;



    private String address;



    @NotNull(message = "Date of Birth is required")
    private LocalDate dateOfBirth;



    @NotNull(message = "Gender is required")
    private Gender gender;



    @NotNull(message = "Blood Group is required")
    private BloodGroup bloodGroup;



    @Pattern(
        regexp = "^[6-9]\\d{9}$",
        message = "Invalid Emergency Contact"
    )
    private String emergencyContact;



    private String allergies;


}