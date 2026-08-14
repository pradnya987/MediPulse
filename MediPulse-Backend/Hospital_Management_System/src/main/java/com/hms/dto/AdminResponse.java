package com.hms.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AdminResponse {

    private Long userId;

    private String fullName;

    private String email;

    private String mobile;

    private String address;

    private String role;

    private Boolean active;
}