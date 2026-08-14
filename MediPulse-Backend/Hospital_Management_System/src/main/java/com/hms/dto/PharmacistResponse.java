package com.hms.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PharmacistResponse {

    private Long userId;

    private UserResponse user;

    private String qualification;

    private String licenseNumber;

    private Integer experience;

    private String counterNumber;
}