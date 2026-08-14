package com.hms.billing.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.hms.billing.dto.BillRequest;
import com.hms.billing.dto.BillResponse;
import com.hms.billing.dto.PaymentVerificationRequest;
import com.hms.billing.service.BillingService;
import com.hms.billing.service.RazorpayService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/bills")
@RequiredArgsConstructor
public class BillingController {

    private final BillingService billingService;

    private final RazorpayService razorpayService;


    // =====================================================
    // CREATE NORMAL BILL
    // =====================================================

    @PostMapping
    public ResponseEntity<BillResponse> createBill(
            @Valid @RequestBody BillRequest request) {

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(billingService.createBill(request));
    }


    // =====================================================
    // GET BILL BY ID
    // =====================================================

    @GetMapping("/{id}")
    public ResponseEntity<BillResponse> getBillById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                billingService.getBillById(id));
    }


    // =====================================================
    // GET BILLS BY PATIENT
    // =====================================================

    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<BillResponse>> getBillsByPatient(
            @PathVariable Long patientId) {

        return ResponseEntity.ok(
                billingService.getBillsByPatient(patientId));
    }


    // =====================================================
    // GET ALL BILLS
    // =====================================================

    @GetMapping
    public ResponseEntity<List<BillResponse>> getAllBills() {

        return ResponseEntity.ok(
                billingService.getAllBills());
    }


    // =====================================================
    // CREATE RAZORPAY ORDER
    // =====================================================

    @PostMapping("/razorpay/create-order")
    public ResponseEntity<?> createRazorpayOrder(
            @RequestBody Map<String, Object> request) {

        try {

            Object amountObject = request.get("amount");

            Object receiptObject = request.get("receipt");


            if (amountObject == null) {

                return ResponseEntity.badRequest()
                        .body(
                                Map.of(
                                        "message",
                                        "Amount is required"
                                )
                        );
            }


            Double amount =
                    Double.valueOf(
                            amountObject.toString()
                    );


            String receipt =
                    receiptObject != null
                            ? receiptObject.toString()
                            : "OPD-" + System.currentTimeMillis();


            String orderId =
                    razorpayService.createOrder(
                            amount,
                            receipt
                    );


            int amountInPaise =
                    (int) Math.round(
                            amount * 100
                    );


            return ResponseEntity.ok(

                    Map.of(
                            "orderId", orderId,
                            "amount", amountInPaise,
                            "currency", "INR"
                    )

            );


        } catch (Exception e) {

            e.printStackTrace();

            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(
                            Map.of(
                                    "message",
                                    "Unable to create Razorpay order"
                            )
                    );
        }
    }


    // =====================================================
    // VERIFY RAZORPAY PAYMENT
    // =====================================================
    //
    // IMPORTANT:
    // This endpoint does NOT require billId.
    //
    // Payment is verified first.
    // After successful verification,
    // React creates the OPD bill.
    //
    // =====================================================

    @PostMapping("/razorpay/verify-payment")
    public ResponseEntity<?> verifyRazorpayPayment(
            @RequestBody PaymentVerificationRequest request) {

        try {

            boolean verified =
                    razorpayService.verifyPayment(
                            request.getRazorpayOrderId(),
                            request.getRazorpayPaymentId(),
                            request.getRazorpaySignature()
                    );


            if (!verified) {

                return ResponseEntity
                        .badRequest()
                        .body(
                                Map.of(
                                        "verified",
                                        false,
                                        "message",
                                        "Razorpay payment verification failed"
                                )
                        );
            }


            return ResponseEntity.ok(

                    Map.of(
                            "verified",
                            true,
                            "message",
                            "Payment verified successfully"
                    )

            );


        } catch (Exception e) {

            e.printStackTrace();

            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(
                            Map.of(
                                    "verified",
                                    false,
                                    "message",
                                    "Payment verification error"
                            )
                    );
        }
    }
}