package com.hms.billing.dto;

import java.time.LocalDateTime;

import com.hms.billing.enums.BillType;
import com.hms.billing.enums.PaymentStatus;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class BillResponse {

    private Long billId;

    private String billNumber;

    private Long patientId;

    private BillType billType;

    private Double amount;

    private PaymentStatus paymentStatus;

    private String razorpayOrderId;

    private String razorpayPaymentId;

    private LocalDateTime billDate;
}