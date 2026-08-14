package com.hms.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import com.hms.entity.Doctor;

public interface DoctorRepository extends JpaRepository<Doctor, Long> {

    Page<Doctor> findByUser_FullNameContainingIgnoreCaseOrUser_EmailContainingIgnoreCaseOrUser_MobileContainingIgnoreCaseOrDepartmentContainingIgnoreCaseOrSpecializationContainingIgnoreCase(
            String fullName,
            String email,
            String mobile,
            String department,
            String specialization,
            Pageable pageable
    );
}