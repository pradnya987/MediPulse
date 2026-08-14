package com.hms.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.hms.dto.OpdBillRequest;
import com.hms.dto.OpdBillResponse;
import com.hms.service.OpdBillService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/opd-bills")
@RequiredArgsConstructor
public class OpdBillController {

    private final OpdBillService opdBillService;

    @PostMapping
    public ResponseEntity<OpdBillResponse> createOpdBill(
            @Valid @RequestBody OpdBillRequest request) {

        return new ResponseEntity<>(
                opdBillService.createOpdBill(request),
                HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<OpdBillResponse>> getAllOpdBills() {

        return ResponseEntity.ok(
                opdBillService.getAllOpdBills());
    }

    @GetMapping("/{opdBillId}")
    public ResponseEntity<OpdBillResponse> getOpdBillById(
            @PathVariable Long opdBillId) {

        return ResponseEntity.ok(
                opdBillService.getOpdBillById(opdBillId));
    }

    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<OpdBillResponse>> getBillsByPatient(
            @PathVariable Long patientId) {

        return ResponseEntity.ok(
                opdBillService.getOpdBillsByPatient(patientId));
    }

    @DeleteMapping("/{opdBillId}")
    public ResponseEntity<String> deleteBill(
            @PathVariable Long opdBillId) {

        opdBillService.deleteOpdBill(opdBillId);

        return ResponseEntity.ok(
                "OPD Bill deleted successfully.");
    }
    
    @PostMapping("/{opdBillId}/verify-payment")
    public ResponseEntity<OpdBillResponse> verifyPayment(
            @PathVariable Long opdBillId,
            @RequestParam String paymentId,
            @RequestParam String signature) {

        return ResponseEntity.ok(
                opdBillService.verifyPayment(
                        opdBillId,
                        paymentId,
                        signature));
    }

}