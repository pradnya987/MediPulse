package com.hms.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import com.hms.dto.PatientRegistrationRequest;
import com.hms.dto.PatientResponse;
import com.hms.service.PatientService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/patients")
@RequiredArgsConstructor
@Validated
public class PatientController {

    private final PatientService patientService;

    // ===========================
    // Register Patient
    // ===========================

    @PostMapping("/register")
    @PreAuthorize("hasAnyRole('ADMIN','RECEPTIONIST')")
    public ResponseEntity<PatientResponse> registerPatient(
            @Valid @RequestBody PatientRegistrationRequest request) {

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(patientService.registerPatient(request));
    }

    // ===========================
    // Get All Patients
    // ===========================

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','RECEPTIONIST','DOCTOR','NURSE')")
    public ResponseEntity<List<PatientResponse>> getAllPatients() {

        return ResponseEntity.ok(
                patientService.getAllPatients());
    }

    // ===========================
    // Get Patient By ID
    // ===========================

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','RECEPTIONIST','DOCTOR','NURSE','PATIENT')")
    public ResponseEntity<PatientResponse> getPatientById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                patientService.getPatientById(id));
    }

    // ===========================
    // Get Patients By Doctor
    // ===========================

    @GetMapping("/doctor/{doctorId}")
    @PreAuthorize("hasRole('DOCTOR')")
    public ResponseEntity<List<PatientResponse>> getPatientsByDoctor(
            @PathVariable Long doctorId) {

        return ResponseEntity.ok(
                patientService.getPatientsByDoctor(doctorId));
    }

    // ===========================
    // Update Patient
    // ===========================

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','RECEPTIONIST')")
    public ResponseEntity<PatientResponse> updatePatient(
            @PathVariable Long id,
            @Valid @RequestBody PatientRegistrationRequest request) {

        return ResponseEntity.ok(
                patientService.updatePatient(id, request));
    }

    // ===========================
    // Delete Patient
    // ===========================

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> deletePatient(
            @PathVariable Long id) {

        patientService.deletePatient(id);

        return ResponseEntity.ok("Patient deleted successfully.");
    }

    // ===========================
    // Search Patients
    // ===========================

    @GetMapping("/search")
    @PreAuthorize("hasAnyRole('ADMIN','RECEPTIONIST','DOCTOR','NURSE')")
    public ResponseEntity<List<PatientResponse>> searchPatients(
            @RequestParam String keyword) {

        return ResponseEntity.ok(
                patientService.searchPatients(keyword));
    }

}