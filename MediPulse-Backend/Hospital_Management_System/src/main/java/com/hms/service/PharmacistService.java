package com.hms.service;

import java.util.List;

import com.hms.dto.PharmacistRequest;
import com.hms.dto.PharmacistResponse;
import com.hms.dto.PharmacistDashboardResponse;

public interface PharmacistService {

    PharmacistResponse createPharmacist(PharmacistRequest request);

    List<PharmacistResponse> getAllPharmacists();

    PharmacistResponse getPharmacistById(Long id);

    PharmacistResponse updatePharmacist(Long id, PharmacistRequest request);

    void deletePharmacist(Long id);
    
    PharmacistDashboardResponse getDashboardStats();
}