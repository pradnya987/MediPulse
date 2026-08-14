package com.hms.dto;

import java.time.LocalDate;

import com.hms.enums.PaymentMode;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class OpdBillResponse {

    private Long opdBillId;

    private String billNumber;

    private LocalDate billDate;

    private Long appointmentId;

    private Long patientId;

    private String patientName;

    private Double consultationFee;

    private PaymentMode paymentMode;

    private Boolean paid;
   
    private String razorpayOrderId;
}