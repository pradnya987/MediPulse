package com.hms.dto;

import java.time.LocalDate;

import com.hms.enums.PaymentMode;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class BillHistoryResponse {

    private Long billId;

    private String billNumber;

    private String patientName;

    private LocalDate billDate;

    private Double totalAmount;

    private PaymentMode paymentMode;

    private Boolean paid;

}