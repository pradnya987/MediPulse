package com.hms.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.hms.entity.OpdBill;
import com.hms.entity.Patient;
import java.util.Optional;


public interface OpdBillRepository
        extends JpaRepository<OpdBill, Long> {

    List<OpdBill> findByPatient(Patient patient);

    
    
    Optional<OpdBill> findByAppointmentAppointmentId(Long appointmentId);
}