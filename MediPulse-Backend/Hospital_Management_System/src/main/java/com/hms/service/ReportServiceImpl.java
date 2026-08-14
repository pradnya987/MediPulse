package com.hms.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.hms.dto.ReportResponse;
import com.hms.entity.Bill;
import com.hms.enums.AppointmentStatus;
import com.hms.repository.AppointmentRepository;
import com.hms.repository.BillRepository;
import com.hms.repository.DoctorRepository;
import com.hms.repository.MedicineRepository;
import com.hms.repository.PatientRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ReportServiceImpl implements ReportService {

    private final AppointmentRepository appointmentRepository;
    private final BillRepository billRepository;
    private final DoctorRepository doctorRepository;
    private final PatientRepository patientRepository;
    private final MedicineRepository medicineRepository;

    @Override
    public ReportResponse getReport() {

        ReportResponse response = new ReportResponse();

        // =========================
        // Appointment Statistics
        // =========================

        response.setTotalAppointments(
                appointmentRepository.count()
        );

        response.setCompletedAppointments(
                (long) appointmentRepository
                        .findByStatus(AppointmentStatus.COMPLETED)
                        .size()
        );

        response.setBookedAppointments(
                (long) appointmentRepository
                        .findByStatus(AppointmentStatus.BOOKED)
                        .size()
        );

        response.setCancelledAppointments(
                (long) appointmentRepository
                        .findByStatus(AppointmentStatus.CANCELLED)
                        .size()
        );

        // =========================
        // Patient / Doctor Statistics
        // =========================

        response.setTotalPatients(
                patientRepository.count()
        );

        response.setTotalDoctors(
                doctorRepository.count()
        );

        // =========================
        // Medicine Statistics
        // =========================

        response.setTotalMedicines(
                medicineRepository.count()
        );

        response.setLowStockMedicines(
                (long) medicineRepository
                        .findLowStockMedicines()
                        .size()
        );

        // =========================
        // Billing Statistics
        // =========================

        List<Bill> bills = billRepository.findAll();

        double totalRevenue = 0.0;
        double paidRevenue = 0.0;
        double pendingRevenue = 0.0;

        for (Bill bill : bills) {

            Double amount = bill.getTotalAmount();

            if (amount == null) {
                amount = 0.0;
            }

            totalRevenue += amount;

            if (Boolean.TRUE.equals(bill.getPaid())) {

                paidRevenue += amount;

            } else {

                pendingRevenue += amount;
            }
        }

        response.setTotalRevenue(totalRevenue);
        response.setPaidRevenue(paidRevenue);
        response.setPendingRevenue(pendingRevenue);

        return response;
    }
}