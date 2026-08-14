package com.hms.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.hms.entity.Pharmacist;

public interface PharmacistRepository extends JpaRepository<Pharmacist, Long> {

    Optional<Pharmacist> findByLicenseNumber(String licenseNumber);

    boolean existsByLicenseNumber(String licenseNumber);

}