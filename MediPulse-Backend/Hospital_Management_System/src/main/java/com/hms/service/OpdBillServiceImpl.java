package com.hms.service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.hms.dto.OpdBillRequest;
import com.hms.dto.OpdBillResponse;
import com.hms.entity.Appointment;
import com.hms.entity.OpdBill;
import com.hms.entity.Patient;
import com.hms.exception.ResourceNotFoundException;
import com.hms.repository.AppointmentRepository;
import com.hms.repository.OpdBillRepository;
import com.hms.repository.PatientRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class OpdBillServiceImpl implements OpdBillService {

    private final OpdBillRepository opdBillRepository;

    private final AppointmentRepository appointmentRepository;

    private final PatientRepository patientRepository;
    private final RazorpayService razorpayService;

    @Override
    public OpdBillResponse createOpdBill(OpdBillRequest request) {

        Appointment appointment =
                appointmentRepository.findById(request.getAppointmentId())
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Appointment not found"));

        Patient patient =
                patientRepository.findById(request.getPatientId())
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Patient not found"));

        // =====================================================
        // CHECK WHETHER BILL ALREADY EXISTS
        // =====================================================

        Optional<OpdBill> existing =
                opdBillRepository.findByAppointmentAppointmentId(
                        request.getAppointmentId());

        if (existing.isPresent()) {

            OpdBill existingBill = existing.get();

            // =================================================
            // RAZORPAY PAYMENT
            // =================================================
            // If Razorpay payment is completed, update the
            // existing bill instead of creating a duplicate.
            // =================================================

            if (request.getPaymentMode() != null &&
                    request.getPaymentMode().name().equals("RAZORPAY")) {

                existingBill.setPaymentMode(
                        request.getPaymentMode());

                existingBill.setPaid(true);

                OpdBill updatedBill =
                        opdBillRepository.save(existingBill);

                return mapToResponse(updatedBill);
            }

            // =================================================
            // CASH BILL ALREADY EXISTS
            // =================================================

            return mapToResponse(existingBill);
        }

        // =====================================================
        // CREATE NEW BILL
        // =====================================================

        OpdBill bill = new OpdBill();

        bill.setAppointment(appointment);

        bill.setPatient(patient);

        bill.setBillNumber(
                "OPD-" +
                UUID.randomUUID()
                        .toString()
                        .substring(0, 8));

        bill.setBillDate(LocalDate.now());

        bill.setConsultationFee(
                appointment.getConsultationFee());

        bill.setPaymentMode(
                request.getPaymentMode());

        bill.setPaid(
                request.getPaid());

        OpdBill saved =
                opdBillRepository.save(bill);

        return mapToResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<OpdBillResponse> getAllOpdBills() {

        return opdBillRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public OpdBillResponse getOpdBillById(Long opdBillId) {

        OpdBill bill =
                opdBillRepository.findById(opdBillId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "OPD Bill not found"));

        return mapToResponse(bill);
    }

    @Override
    @Transactional(readOnly = true)
    public List<OpdBillResponse> getOpdBillsByPatient(Long patientId) {

        Patient patient =
                patientRepository.findById(patientId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Patient not found"));

        return opdBillRepository.findByPatient(patient)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    public void deleteOpdBill(Long opdBillId) {

        OpdBill bill =
                opdBillRepository.findById(opdBillId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "OPD Bill not found"));

        opdBillRepository.delete(bill);
    }

    private OpdBillResponse mapToResponse(OpdBill bill) {

        OpdBillResponse response = new OpdBillResponse();

        response.setOpdBillId(bill.getOpdBillId());

        response.setBillNumber(bill.getBillNumber());

        response.setBillDate(bill.getBillDate());

        response.setAppointmentId(
                bill.getAppointment().getAppointmentId());

        response.setPatientId(
                bill.getPatient().getUserId());

        response.setPatientName(
                bill.getPatient().getUser().getFullName());

        response.setConsultationFee(
                bill.getConsultationFee());

        response.setPaymentMode(
                bill.getPaymentMode());

        response.setPaid(
                bill.getPaid());

        response.setRazorpayOrderId(
                bill.getRazorpayOrderId());

        return response;
    }
    
    @Override
    public OpdBillResponse verifyPayment(
            Long opdBillId,
            String paymentId,
            String signature) {

        OpdBill bill =
                opdBillRepository.findById(opdBillId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "OPD Bill not found"));

        boolean verified =
                razorpayService.verifyPayment(
                        bill.getRazorpayOrderId(),
                        paymentId,
                        signature);

        if (!verified) {

            throw new IllegalArgumentException(
                    "Razorpay payment verification failed");
        }

        bill.setRazorpayPaymentId(paymentId);

        bill.setPaid(true);

        OpdBill saved =
                opdBillRepository.save(bill);

        return mapToResponse(saved);
    }
}