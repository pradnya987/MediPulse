package com.hms.service;

import java.util.List;

import com.hms.dto.PatientRegistrationRequest;
import com.hms.dto.PatientResponse;

public interface PatientService {

    PatientResponse registerPatient(
            PatientRegistrationRequest request
    );

    List<PatientResponse> getAllPatients();

    PatientResponse getPatientById(
            Long id
    );

    // ===========================
    // Get Patients By Doctor
    // ===========================

    List<PatientResponse> getPatientsByDoctor(
            Long doctorId
    );

    PatientResponse updatePatient(
            Long id,
            PatientRegistrationRequest request
    );

    void deletePatient(
            Long id
    );

    List<PatientResponse> searchPatients(
            String keyword
    );
    
    

}