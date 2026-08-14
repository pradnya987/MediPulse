package com.hms.dto;

import java.time.LocalDate;
import java.util.List;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PrescriptionResponse {

    private Long prescriptionId;

    private Long appointmentId;

    private Long doctorId;

    private String doctorName;

    private Long patientId;

    private String patientName;

    private LocalDate prescriptionDate;

    private String diagnosis;

    private String notes;

    private List<PrescriptionItemResponse> prescriptionItems;
}