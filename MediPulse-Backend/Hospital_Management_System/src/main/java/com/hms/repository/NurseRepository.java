package com.hms.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.hms.entity.Nurse;

public interface NurseRepository extends JpaRepository<Nurse, Long> {

}