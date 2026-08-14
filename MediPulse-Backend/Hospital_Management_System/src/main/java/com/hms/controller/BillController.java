package com.hms.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.hms.dto.BillRequest;
import com.hms.dto.BillResponse;
import com.hms.entity.Bill;
import com.hms.service.BillService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/bills")
@RequiredArgsConstructor
public class BillController {

    private final BillService billService;

    @PostMapping
    public ResponseEntity<BillResponse> createBill(
            @Valid @RequestBody BillRequest request) {

        return new ResponseEntity<>(
                billService.createBill(request),
                HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<BillResponse>> getAllBills() {

        return ResponseEntity.ok(
                billService.getAllBills());
    }

    @GetMapping("/{billId}")
    public ResponseEntity<BillResponse> getBillById(
            @PathVariable Long billId) {

        return ResponseEntity.ok(
                billService.getBillById(billId));
    }

    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<BillResponse>> getBillsByPatient(
            @PathVariable Long patientId) {

        return ResponseEntity.ok(
                billService.getBillsByPatient(patientId));
    }

    @DeleteMapping("/{billId}")
    public ResponseEntity<String> deleteBill(
            @PathVariable Long billId) {

        billService.deleteBill(billId);

        return ResponseEntity.ok("Bill deleted successfully.");
    }
    
    
    @GetMapping("/exists/{appointmentId}")
    public ResponseEntity<Boolean> billExists(
            @PathVariable Long appointmentId) {

        return ResponseEntity.ok(
                billService.billExists(appointmentId));

    }
}