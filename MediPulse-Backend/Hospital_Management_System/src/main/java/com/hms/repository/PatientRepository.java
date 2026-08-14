package com.hms.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.hms.entity.Patient;

public interface PatientRepository extends JpaRepository<Patient, Long> {


    Optional<Patient> findByPatientCode(String patientCode);


    List<Patient> findByPatientCodeContainingIgnoreCase(
            String patientCode
    );


    List<Patient> findByUser_FullNameContainingIgnoreCase(
            String fullName
    );


    List<Patient> findByUser_EmailContainingIgnoreCase(
            String email
    );


    long count();

}