package com.hms.service;

import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.hms.dto.AdminResponse;
import com.hms.dto.DashboardResponse;
import com.hms.dto.LowStockMedicineResponse;
import com.hms.entity.User;
import com.hms.exception.ResourceNotFoundException;
import com.hms.repository.AppointmentRepository;
import com.hms.repository.DoctorRepository;
import com.hms.repository.MedicineRepository;
import com.hms.repository.PatientRepository;
import com.hms.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AdminServiceImpl implements AdminService {

    private final DoctorRepository doctorRepository;

    private final PatientRepository patientRepository;

    private final MedicineRepository medicineRepository;

    private final AppointmentRepository appointmentRepository;

    private final UserRepository userRepository;


    // ==========================
    // Dashboard
    // ==========================

    @Override
    public DashboardResponse getDashboard() {

        DashboardResponse response =
                new DashboardResponse();


        // Total Doctors

        response.setTotalDoctors(
                doctorRepository.count()
        );


        // Total Patients

        response.setTotalPatients(
                patientRepository.count()
        );


        // Total Medicines

        response.setTotalMedicines(
                medicineRepository.count()
        );


        // Total Appointments

        response.setTotalAppointments(
                appointmentRepository.count()
        );


        // ==========================
        // Low Stock Medicines
        // ==========================

        List<LowStockMedicineResponse> lowStockMedicines =

                medicineRepository
                        .findLowStockMedicines()
                        .stream()
                        .map(medicine -> {

                            LowStockMedicineResponse dto =
                                    new LowStockMedicineResponse();


                            dto.setMedicineId(
                                    medicine.getMedicineId()
                            );


                            dto.setMedicineName(
                                    medicine.getMedicineName()
                            );


                            dto.setManufacturer(
                                    medicine.getManufacturer()
                            );


                            // Batch Number

                            dto.setBatchNumber(
                                    medicine.getBatchNumber()
                            );


                            dto.setStockQuantity(
                                    medicine.getStockQuantity()
                            );


                            dto.setMinimumStock(
                                    medicine.getMinimumStock()
                            );


                            dto.setStatus(
                                    medicine.getStatus().name()
                            );


                            return dto;

                        })
                        .toList();


        response.setLowStockMedicines(
                lowStockMedicines
        );


        return response;
    }


    // ==========================
    // Admin Profile
    // ==========================

    @Override
    public AdminResponse getMyProfile() {

        Authentication authentication =
                SecurityContextHolder
                        .getContext()
                        .getAuthentication();


        String email =
                authentication.getName();


        User user =
                userRepository
                        .findByEmail(email)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Admin not found."
                                )
                        );


        AdminResponse response =
                new AdminResponse();


        response.setUserId(
                user.getUserId()
        );


        response.setFullName(
                user.getFullName()
        );


        response.setEmail(
                user.getEmail()
        );


        response.setMobile(
                user.getMobile()
        );


        response.setAddress(
                user.getAddress()
        );


        response.setRole(
                user.getRole().name()
        );


        response.setActive(
                user.getActive()
        );


        return response;
    }

}