package com.hms.service;

import org.springframework.data.domain.Page;

import com.hms.dto.DoctorRequest;
import com.hms.dto.DoctorResponse;

public interface DoctorService {

    DoctorResponse createDoctor(DoctorRequest request);

    Page<DoctorResponse> getAllDoctors(int page, int size);

    Page<DoctorResponse> searchDoctors(String keyword, int page, int size);

    DoctorResponse getDoctorById(Long id);

    DoctorResponse updateDoctor(Long id, DoctorRequest request);

    void deleteDoctor(Long id);
}