package com.hms.dto;

import java.time.LocalDate;
import java.time.LocalTime;

import com.hms.enums.AppointmentStatus;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AppointmentResponse {

    private Long appointmentId;

    private String appointmentNumber;

    private Long patientId;
    private String patientName;

    private Long doctorId;
    private String doctorName;
    private String specialization;

    private LocalDate appointmentDate;

    private LocalTime appointmentTime;

    private Integer tokenNumber;

    private AppointmentStatus status;

    private String symptoms;

    private Double consultationFee;
}