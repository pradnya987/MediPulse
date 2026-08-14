package com.hms.dto;

import com.hms.enums.Shift;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ReceptionistResponse {

    private Long userId;

    private UserResponse user;

    private Shift shift;

    private String counterNumber;
}