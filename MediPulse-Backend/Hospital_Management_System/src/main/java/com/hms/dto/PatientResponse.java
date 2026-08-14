package com.hms.dto;

import java.time.LocalDate;

import com.hms.enums.BloodGroup;
import com.hms.enums.Gender;

import lombok.Getter;
import lombok.Setter;


@Getter
@Setter
public class PatientResponse {


    private Long userId;


    private String patientCode;


    private String fullName;


    private String email;


    private String mobile;


    private String address;


    private LocalDate dateOfBirth;


    private Gender gender;


    private BloodGroup bloodGroup;


    private String emergencyContact;


    private String allergies;

}