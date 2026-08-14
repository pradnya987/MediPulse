package com.hms.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PharmacistRequest {

    @Valid
    @NotNull(message = "User details are required")
    private UserRequest user;

    @NotBlank(message = "Qualification is required")
    private String qualification;

    @NotBlank(message = "License Number is required")
    private String licenseNumber;

    @NotNull(message = "Experience is required")
    @Min(value = 0, message = "Experience cannot be negative")
    private Integer experience;

    private String counterNumber;
}