package com.hms.billing.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.hms.billing.dto.BillRequest;
import com.hms.billing.dto.BillResponse;
import com.hms.billing.entity.Bill;
import com.hms.billing.enums.PaymentStatus;
import com.hms.billing.exception.ResourceNotFoundException;
import com.hms.billing.repository.BillRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class BillingServiceImpl implements BillingService {

	private final BillRepository billRepository;
	private final RazorpayService razorpayService;
	

    @Override
    public BillResponse createBill(BillRequest request) {

        Bill bill = new Bill();

        bill.setBillNumber(generateBillNumber());

        bill.setPatientId(request.getPatientId());

        bill.setBillType(request.getBillType());

        bill.setAmount(request.getAmount());
        
        // New bill starts as PENDING
        bill.setPaymentStatus(PaymentStatus.PENDING);

        // Set current date and time
        bill.setBillDate(LocalDateTime.now());

        try {

            String razorpayOrderId =
                    razorpayService.createOrder(
                            request.getAmount(),
                            bill.getBillNumber());

            bill.setRazorpayOrderId(razorpayOrderId);

        } catch (Exception e) {

            throw new RuntimeException(
                    "Unable to create Razorpay order.",
                    e);
        }

        Bill savedBill = billRepository.save(bill);

        return mapToResponse(savedBill);
    }

    @Override
    public BillResponse getBillById(Long id) {

        Bill bill = billRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Bill not found with id: " + id));

        return mapToResponse(bill);
    }

    @Override
    public List<BillResponse> getBillsByPatient(Long patientId) {

        return billRepository.findByPatientId(patientId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<BillResponse> getAllBills() {

        return billRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private String generateBillNumber() {

        return "BILL-" +
                UUID.randomUUID()
                        .toString()
                        .substring(0, 8)
                        .toUpperCase();
    }

    private BillResponse mapToResponse(Bill bill) {

        BillResponse response = new BillResponse();

        response.setBillId(bill.getBillId());
        response.setBillNumber(bill.getBillNumber());
        response.setPatientId(bill.getPatientId());
        response.setBillType(bill.getBillType());
        response.setAmount(bill.getAmount());
        response.setPaymentStatus(bill.getPaymentStatus());
        response.setRazorpayOrderId(bill.getRazorpayOrderId());
        response.setRazorpayPaymentId(bill.getRazorpayPaymentId());
        response.setBillDate(bill.getBillDate());

        return response;
    }
    
    @Override
    public BillResponse verifyPayment(
            Long billId,
            String razorpayOrderId,
            String razorpayPaymentId,
            String razorpaySignature) {

        Bill bill = billRepository.findById(billId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Bill not found with id: " + billId));

        boolean verified = razorpayService.verifyPayment(
                razorpayOrderId,
                razorpayPaymentId,
                razorpaySignature);

        if (!verified) {
            throw new RuntimeException("Razorpay payment verification failed.");
        }

        bill.setPaymentStatus(PaymentStatus.PAID);
        bill.setRazorpayPaymentId(razorpayPaymentId);

        Bill updatedBill = billRepository.save(bill);

        return mapToResponse(updatedBill);
    }
}