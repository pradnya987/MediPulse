package com.hms.service;

import java.util.List;

import com.hms.dto.OpdBillRequest;
import com.hms.dto.OpdBillResponse;

public interface OpdBillService {

	OpdBillResponse createOpdBill(OpdBillRequest request);

	OpdBillResponse verifyPayment(
	        Long opdBillId,
	        String paymentId,
	        String signature);

    List<OpdBillResponse> getAllOpdBills();

    OpdBillResponse getOpdBillById(Long opdBillId);

    List<OpdBillResponse> getOpdBillsByPatient(Long patientId);

    void deleteOpdBill(Long opdBillId);
}