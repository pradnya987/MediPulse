package com.hms.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.hms.entity.Receptionist;
import com.hms.enums.Shift;

public interface ReceptionistRepository extends JpaRepository<Receptionist, Long> {

    List<Receptionist> findByShift(Shift shift);

}