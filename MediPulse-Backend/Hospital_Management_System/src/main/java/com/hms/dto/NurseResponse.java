package com.hms.dto;

import com.hms.enums.Shift;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class NurseResponse {

    private Long userId;

    private UserResponse user;

    private String qualification;

    private String ward;

    private Shift shift;
}