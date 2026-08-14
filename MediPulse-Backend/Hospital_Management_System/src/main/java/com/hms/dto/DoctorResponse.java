package com.hms.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class DoctorResponse {

    private Long userId;

    private UserResponse user;

    private String specialization;

    private String department;

    private String qualification;

    private Integer experience;

    private Double consultationFee;
}