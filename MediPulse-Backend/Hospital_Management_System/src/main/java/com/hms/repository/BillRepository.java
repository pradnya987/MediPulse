package com.hms.repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.hms.entity.Appointment;
import com.hms.entity.Bill;
import com.hms.entity.Patient;

public interface BillRepository extends JpaRepository<Bill, Long> {

    Optional<Bill> findByBillNumber(String billNumber);
    
    Optional<Bill> findByAppointment(Appointment appointment);

    List<Bill> findByPatient(Patient patient);

    List<Bill> findByBillDate(LocalDate billDate);

    boolean existsByBillNumber(String billNumber);
    
    boolean existsByAppointment(Appointment appointment);

}