package com.hms.service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.hms.dto.BillHistoryResponse;
import com.hms.dto.BillItemRequest;
import com.hms.dto.BillResponse;
import com.hms.dto.BillRequest;
import com.hms.entity.Appointment;
import com.hms.entity.Bill;
import com.hms.entity.BillItem;
import com.hms.entity.Medicine;
import com.hms.entity.Patient;
import com.hms.enums.MedicineStatus;
import com.hms.exception.ResourceNotFoundException;
import com.hms.repository.AppointmentRepository;
import com.hms.repository.BillRepository;
import com.hms.repository.MedicineRepository;
import com.hms.repository.PatientRepository;
import com.hms.service.BillService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class BillServiceImpl implements BillService {

    private final BillRepository billRepository;
    private final AppointmentRepository appointmentRepository;
    private final PatientRepository patientRepository;
    private final MedicineRepository medicineRepository;

    @Override
    public BillResponse createBill(BillRequest request) {

        Appointment appointment = appointmentRepository.findById(request.getAppointmentId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Appointment not found"));
        
        if (billRepository.findByAppointment(appointment).isPresent()) {

            throw new RuntimeException(
                    "Bill already generated for this appointment.");

        }
        

        Patient patient = patientRepository.findById(request.getPatientId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Patient not found"));

        Bill bill = new Bill();

        bill.setAppointment(appointment);
        bill.setPatient(patient);

        bill.setBillDate(LocalDate.now());

        bill.setBillNumber(
                "BILL-" + UUID.randomUUID().toString().substring(0, 8));

        bill.setPaymentMode(request.getPaymentMode());

        bill.setPaid(request.getPaid());

        bill.setOpdAmount(0.0);

        double medicineAmount = 0.0;

        List<BillItem> billItems = new ArrayList<>();
        
        for (BillItemRequest itemRequest : request.getBillItems()) {

            Medicine medicine = medicineRepository.findById(itemRequest.getMedicineId())
                    .orElseThrow(() ->
                            new ResourceNotFoundException(
                                    "Medicine not found with ID : "
                                            + itemRequest.getMedicineId()));

            if (medicine.getStockQuantity() < itemRequest.getQuantity()) {
                throw new RuntimeException(
                        "Insufficient stock for medicine : "
                                + medicine.getMedicineName());
            }

            BillItem billItem = new BillItem();

            billItem.setBill(bill);

            billItem.setMedicine(medicine);

            billItem.setQuantity(itemRequest.getQuantity());

            billItem.setUnitPrice(medicine.getSellingPrice());

            double totalPrice =
                    medicine.getSellingPrice() * itemRequest.getQuantity();

            billItem.setTotalPrice(totalPrice);

            medicineAmount += totalPrice;

            medicine.setStockQuantity(
                    medicine.getStockQuantity()
                            - itemRequest.getQuantity());

            if (medicine.getStockQuantity() <= 0) {

                medicine.setStatus(MedicineStatus.OUT_OF_STOCK);

            } else {

                medicine.setStatus(MedicineStatus.AVAILABLE);
            }

            medicineRepository.save(medicine);

            billItems.add(billItem);
        }

        bill.setMedicineAmount(medicineAmount);

        bill.setTotalAmount(medicineAmount);
        bill.setBillItems(billItems);
        Bill savedBill = billRepository.save(bill);

        return mapToResponse(savedBill);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<BillResponse> getAllBills() {

        return billRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public BillResponse getBillById(Long billId) {

        Bill bill = billRepository.findById(billId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Bill not found"));

        return mapToResponse(bill);
    }

    @Override
    @Transactional(readOnly = true)
    public List<BillResponse> getBillsByPatient(Long patientId) {

        Patient patient = patientRepository.findById(patientId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Patient not found"));

        return billRepository.findByPatient(patient)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    public void deleteBill(Long billId) {

        Bill bill = billRepository.findById(billId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Bill not found"));

        billRepository.delete(bill);
    }
    
    private BillResponse mapToResponse(Bill bill) {

        BillResponse response = new BillResponse();

        response.setBillId(bill.getBillId());

        response.setBillNumber(bill.getBillNumber());

        response.setBillDate(bill.getBillDate());

        response.setAppointmentId(
                bill.getAppointment().getAppointmentId());

        response.setPatientId(
                bill.getPatient().getUserId());

        response.setPatientName(
                bill.getPatient().getUser().getFullName());

        response.setOpdAmount(
                bill.getOpdAmount());

        response.setMedicineAmount(
                bill.getMedicineAmount());

        response.setTotalAmount(
                bill.getTotalAmount());

        response.setPaymentMode(
                bill.getPaymentMode());

        response.setPaid(
                bill.getPaid());

        List<com.hms.dto.BillItemResponse> itemResponses =
                bill.getBillItems()
                        .stream()
                        .map(this::mapBillItem)
                        .toList();

        response.setBillItems(itemResponses);

        return response;
    }

    private com.hms.dto.BillItemResponse mapBillItem(BillItem item) {

        com.hms.dto.BillItemResponse response =
                new com.hms.dto.BillItemResponse();

        response.setBillItemId(
                item.getBillItemId());

        response.setMedicineId(
                item.getMedicine().getMedicineId());

        response.setMedicineName(
                item.getMedicine().getMedicineName());

        response.setQuantity(
                item.getQuantity());

        response.setUnitPrice(
                item.getUnitPrice());

        response.setTotalPrice(
                item.getTotalPrice());

        return response;
    }
    
    
    @Override
    @Transactional(readOnly = true)
    public boolean billExists(Long appointmentId) {

        Appointment appointment =
                appointmentRepository.findById(appointmentId)
                        .orElseThrow(() ->
                                new ResourceNotFoundException("Appointment not found"));

        return billRepository.existsByAppointment(appointment);

    }
    
    
   

}