package com.hms.dto;

import com.hms.enums.Role;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserResponse {

    private Long userId;

    private String fullName;

    private String email;

    private String mobile;

    private String address;

    private Role role;

    private Boolean active;

}