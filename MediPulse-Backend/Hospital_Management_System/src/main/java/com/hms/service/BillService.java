package com.hms.service;

import java.util.List;

import com.hms.dto.BillRequest;
import com.hms.dto.BillResponse;

public interface BillService {

    BillResponse createBill(BillRequest request);

    List<BillResponse> getAllBills();

    BillResponse getBillById(Long billId);

    List<BillResponse> getBillsByPatient(Long patientId);
    
    boolean billExists(Long appointmentId);

    void deleteBill(Long billId);
}