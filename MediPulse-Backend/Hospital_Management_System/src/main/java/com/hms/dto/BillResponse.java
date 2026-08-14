package com.hms.dto;

import java.time.LocalDate;
import java.util.List;

import com.hms.enums.PaymentMode;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class BillResponse {

    private Long billId;

    private String billNumber;

    private LocalDate billDate;

    private Long appointmentId;

    private Long patientId;

    private String patientName;

    private Double opdAmount;

    private Double medicineAmount;

    private Double totalAmount;

    private PaymentMode paymentMode;

    private Boolean paid;

    private List<BillItemResponse> billItems;
}