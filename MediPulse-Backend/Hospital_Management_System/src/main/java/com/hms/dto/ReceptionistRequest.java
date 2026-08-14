package com.hms.dto;

import com.hms.enums.Shift;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ReceptionistRequest {

    @Valid
    @NotNull(message = "User details are required")
    private UserRequest user;

    @NotNull(message = "Shift is required")
    private Shift shift;

    @NotBlank(message = "Counter number is required")
    private String counterNumber;
}