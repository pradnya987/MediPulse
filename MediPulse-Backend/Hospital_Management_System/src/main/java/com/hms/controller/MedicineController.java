package com.hms.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import com.hms.dto.MedicineRequest;
import com.hms.dto.MedicineResponse;
import com.hms.service.MedicineService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/medicines")
@RequiredArgsConstructor
@Validated
public class MedicineController {

    private final MedicineService medicineService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public MedicineResponse addMedicine(
            @Valid @RequestBody MedicineRequest request) {

        return medicineService.addMedicine(request);
    }

    @GetMapping
    public List<MedicineResponse> getAllMedicines() {

        return medicineService.getAllMedicines();
    }

    @GetMapping("/{medicineId}")
    public MedicineResponse getMedicineById(
            @PathVariable Long medicineId) {

        return medicineService.getMedicineById(medicineId);
    }

    @PutMapping("/{medicineId}")
    public MedicineResponse updateMedicine(
            @PathVariable Long medicineId,
            @Valid @RequestBody MedicineRequest request) {

        return medicineService.updateMedicine(medicineId, request);
    }

    @DeleteMapping("/{medicineId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteMedicine(
            @PathVariable Long medicineId) {

        medicineService.deleteMedicine(medicineId);
    }

    @GetMapping("/search")
    public List<MedicineResponse> searchMedicines(
            @RequestParam String keyword) {

        return medicineService.searchMedicines(keyword);
    }

    @GetMapping("/category/{category}")
    public List<MedicineResponse> getMedicinesByCategory(
            @PathVariable String category) {

        return medicineService.getMedicinesByCategory(category);
    }

    @GetMapping("/status/{status}")
    public List<MedicineResponse> getMedicinesByStatus(
            @PathVariable String status) {

        return medicineService.getMedicinesByStatus(status);
    }

    @GetMapping("/low-stock")
    public List<MedicineResponse> getLowStockMedicines() {

        return medicineService.getLowStockMedicines();
    }
}