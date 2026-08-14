package com.hms.dto;

import java.util.List;

import com.hms.enums.PaymentMode;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class BillRequest {

    @NotNull(message = "Appointment Id is required")
    private Long appointmentId;

    @NotNull(message = "Patient Id is required")
    private Long patientId;

    @NotNull(message = "Payment mode is required")
    private PaymentMode paymentMode;

    private Boolean paid = true;

    @Valid
    @NotEmpty(message = "Bill items cannot be empty")
    private List<BillItemRequest> billItems;
}