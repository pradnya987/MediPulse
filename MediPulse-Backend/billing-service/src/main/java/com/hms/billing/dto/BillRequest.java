package com.hms.billing.dto;

import com.hms.billing.enums.BillType;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class BillRequest {

    @NotNull
    private Long patientId;

    @NotNull
    private BillType billType;

    @NotNull
    @Positive
    private Double amount;
}