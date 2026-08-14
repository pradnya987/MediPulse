package com.hms.billing.service;

import java.util.List;

import com.hms.billing.dto.BillRequest;
import com.hms.billing.dto.BillResponse;

public interface BillingService {

    BillResponse createBill(BillRequest request);

    BillResponse getBillById(Long id);

    List<BillResponse> getBillsByPatient(Long patientId);

    List<BillResponse> getAllBills();
    BillResponse verifyPayment(
            Long billId,
            String razorpayOrderId,
            String razorpayPaymentId,
            String razorpaySignature);
}