package com.hms.dto;

import java.time.LocalDate;
import java.util.List;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PrescriptionRequest {

    @NotNull(message = "Appointment ID is required")
    private Long appointmentId;

    @NotNull(message = "Doctor ID is required")
    private Long doctorId;

    @NotNull(message = "Patient ID is required")
    private Long patientId;

    @NotNull(message = "Prescription date is required")
    private LocalDate prescriptionDate;

    private String diagnosis;

    private String notes;

    @Valid
    @NotEmpty(message = "At least one medicine must be prescribed")
    private List<PrescriptionItemRequest> prescriptionItems;
}