package com.hms.service;

import java.util.List;

import com.hms.dto.MedicineRequest;
import com.hms.dto.MedicineResponse;

public interface MedicineService {

    MedicineResponse addMedicine(MedicineRequest request);

    List<MedicineResponse> getAllMedicines();

    MedicineResponse getMedicineById(Long medicineId);

    MedicineResponse updateMedicine(Long medicineId, MedicineRequest request);

    void deleteMedicine(Long medicineId);

    List<MedicineResponse> searchMedicines(String keyword);

    List<MedicineResponse> getMedicinesByCategory(String category);

    List<MedicineResponse> getMedicinesByStatus(String status);

    List<MedicineResponse> getLowStockMedicines();
}