package com.hms.dto;

import com.hms.enums.Shift;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class NurseRequest {

    @Valid
    @NotNull(message = "User details are required")
    private UserRequest user;

    @NotBlank(message = "Qualification is required")
    private String qualification;

    @NotBlank(message = "Ward is required")
    private String ward;

    @NotNull(message = "Shift is required")
    private Shift shift;
}