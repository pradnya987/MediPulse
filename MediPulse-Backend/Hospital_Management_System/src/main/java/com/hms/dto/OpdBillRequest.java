package com.hms.dto;

import com.hms.enums.PaymentMode;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class OpdBillRequest {

    @NotNull(message = "Appointment Id is required")
    private Long appointmentId;

    @NotNull(message = "Patient Id is required")
    private Long patientId;

    @NotNull(message = "Payment mode is required")
    private PaymentMode paymentMode;

    private Boolean paid = false;
}