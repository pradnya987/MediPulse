package com.hms.service;

import java.util.List;

import com.hms.dto.PrescriptionRequest;
import com.hms.dto.PrescriptionResponse;

public interface PrescriptionService {

    // Create Prescription
    PrescriptionResponse createPrescription(PrescriptionRequest request);

    // Get All Prescriptions
    List<PrescriptionResponse> getAllPrescriptions();

    // Get Prescription By Id
    PrescriptionResponse getPrescriptionById(Long prescriptionId);

    // Get Prescriptions By Doctor
    List<PrescriptionResponse> getPrescriptionsByDoctor(Long doctorId);

    // Get Prescriptions By Patient
    List<PrescriptionResponse> getPrescriptionsByPatient(Long patientId);

    // Get Prescription By Appointment
    List<PrescriptionResponse> getPrescriptionsByAppointment(Long appointmentId);

    // ⭐ NEW METHOD
    PrescriptionResponse getPrescriptionByAppointmentId(Long appointmentId);

    // Delete Prescription
    void deletePrescription(Long prescriptionId);
}