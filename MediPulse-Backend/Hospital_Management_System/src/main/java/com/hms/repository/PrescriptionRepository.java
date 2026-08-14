package com.hms.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.hms.entity.Prescription;

public interface PrescriptionRepository extends JpaRepository<Prescription, Long> {

    List<Prescription> findByDoctorUserId(Long doctorId);

    List<Prescription> findByPatientUserId(Long patientId);

    List<Prescription> findByAppointmentAppointmentId(Long appointmentId);

    Optional<Prescription> findFirstByAppointmentAppointmentId(Long appointmentId);

}