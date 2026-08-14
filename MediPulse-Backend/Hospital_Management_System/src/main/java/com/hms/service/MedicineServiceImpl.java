package com.hms.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.hms.dto.MedicineRequest;
import com.hms.dto.MedicineResponse;
import com.hms.entity.Medicine;
import com.hms.enums.MedicineCategory;
import com.hms.enums.MedicineStatus;
import com.hms.exception.ResourceNotFoundException;
import com.hms.repository.MedicineRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class MedicineServiceImpl implements MedicineService {

    private final MedicineRepository medicineRepository;

    @Override
    public MedicineResponse addMedicine(MedicineRequest request) {

        if (medicineRepository.existsByMedicineName(request.getMedicineName())) {
            throw new RuntimeException("Medicine already exists with name : "
                    + request.getMedicineName());
        }

        if (medicineRepository.existsByBatchNumber(request.getBatchNumber())) {
            throw new RuntimeException("Batch number already exists : "
                    + request.getBatchNumber());
        }

        Medicine medicine = new Medicine();

        medicine.setMedicineName(request.getMedicineName());
        medicine.setManufacturer(request.getManufacturer());
        medicine.setCategory(request.getCategory());
        medicine.setBatchNumber(request.getBatchNumber());
        medicine.setStockQuantity(request.getStockQuantity());
        medicine.setMinimumStock(request.getMinimumStock());
        medicine.setPurchasePrice(request.getPurchasePrice());
        medicine.setSellingPrice(request.getSellingPrice());
        medicine.setExpiryDate(request.getExpiryDate());
        medicine.setStatus(request.getStatus());

        Medicine savedMedicine = medicineRepository.save(medicine);

        return mapToResponse(savedMedicine);
    }

    @Override
    @Transactional(readOnly = true)
    public List<MedicineResponse> getAllMedicines() {

        return medicineRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    
    @Override
    @Transactional(readOnly = true)
    public MedicineResponse getMedicineById(Long medicineId) {

        Medicine medicine = medicineRepository.findById(medicineId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Medicine not found with ID : " + medicineId));

        return mapToResponse(medicine);
    }

    @Override
    public MedicineResponse updateMedicine(Long medicineId,
                                           MedicineRequest request) {

        Medicine medicine = medicineRepository.findById(medicineId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Medicine not found with ID : " + medicineId));

        if (!medicine.getMedicineName().equals(request.getMedicineName())
                && medicineRepository.existsByMedicineName(request.getMedicineName())) {

            throw new RuntimeException(
                    "Medicine already exists with name : "
                            + request.getMedicineName());
        }

        if (!medicine.getBatchNumber().equals(request.getBatchNumber())
                && medicineRepository.existsByBatchNumber(request.getBatchNumber())) {

            throw new RuntimeException(
                    "Batch number already exists : "
                            + request.getBatchNumber());
        }

        medicine.setMedicineName(request.getMedicineName());
        medicine.setManufacturer(request.getManufacturer());
        medicine.setCategory(request.getCategory());
        medicine.setBatchNumber(request.getBatchNumber());
        medicine.setStockQuantity(request.getStockQuantity());
        medicine.setMinimumStock(request.getMinimumStock());
        medicine.setPurchasePrice(request.getPurchasePrice());
        medicine.setSellingPrice(request.getSellingPrice());
        medicine.setExpiryDate(request.getExpiryDate());
        medicine.setStatus(request.getStatus());

        Medicine updatedMedicine = medicineRepository.save(medicine);

        return mapToResponse(updatedMedicine);
    }

    @Override
    public void deleteMedicine(Long medicineId) {

        Medicine medicine = medicineRepository.findById(medicineId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Medicine not found with ID : " + medicineId));

        medicineRepository.delete(medicine);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<MedicineResponse> getMedicinesByCategory(String category) {

        MedicineCategory medicineCategory;

        try {
            medicineCategory = MedicineCategory.valueOf(category.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new RuntimeException("Invalid medicine category : " + category);
        }

        return medicineRepository.findByCategory(medicineCategory)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<MedicineResponse> getMedicinesByStatus(String status) {

        MedicineStatus medicineStatus;

        try {
            medicineStatus = MedicineStatus.valueOf(status.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new RuntimeException("Invalid medicine status : " + status);
        }

        return medicineRepository.findByStatus(medicineStatus)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<MedicineResponse> getLowStockMedicines() {

        return medicineRepository
                .findByStockQuantityLessThanEqual(10)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private MedicineResponse mapToResponse(Medicine medicine) {

        MedicineResponse response = new MedicineResponse();

        response.setMedicineId(medicine.getMedicineId());
        response.setMedicineName(medicine.getMedicineName());
        response.setManufacturer(medicine.getManufacturer());
        response.setCategory(medicine.getCategory());
        response.setBatchNumber(medicine.getBatchNumber());
        response.setStockQuantity(medicine.getStockQuantity());
        response.setMinimumStock(medicine.getMinimumStock());
        response.setPurchasePrice(medicine.getPurchasePrice());
        response.setSellingPrice(medicine.getSellingPrice());
        response.setExpiryDate(medicine.getExpiryDate());
        response.setStatus(medicine.getStatus());

        return response;
    }

    @Override
    @Transactional(readOnly = true)
    public List<MedicineResponse> searchMedicines(String keyword) {

        return medicineRepository
                .findByMedicineNameContainingIgnoreCase(keyword)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());

    }
}