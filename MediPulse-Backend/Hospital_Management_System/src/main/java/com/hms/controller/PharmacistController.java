package com.hms.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import com.hms.dto.PharmacistRequest;
import com.hms.dto.PharmacistResponse;
import com.hms.service.PharmacistService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import com.hms.dto.PharmacistDashboardResponse;

@RestController
@RequestMapping("/api/pharmacists")
@RequiredArgsConstructor
@Validated
public class PharmacistController {

    private final PharmacistService pharmacistService;

    @PostMapping
    public ResponseEntity<PharmacistResponse> createPharmacist(
            @Valid @RequestBody PharmacistRequest request) {

        PharmacistResponse response =
                pharmacistService.createPharmacist(request);

        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<PharmacistResponse>> getAllPharmacists() {

        return ResponseEntity.ok(
                pharmacistService.getAllPharmacists());
    }
    
    
    @GetMapping("/dashboard")
    public ResponseEntity<PharmacistDashboardResponse> getDashboardStats() {

        return ResponseEntity.ok(
                pharmacistService.getDashboardStats()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<PharmacistResponse> getPharmacistById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                pharmacistService.getPharmacistById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<PharmacistResponse> updatePharmacist(
            @PathVariable Long id,
            @Valid @RequestBody PharmacistRequest request) {

        return ResponseEntity.ok(
                pharmacistService.updatePharmacist(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deletePharmacist(
            @PathVariable Long id) {

        pharmacistService.deletePharmacist(id);

        return ResponseEntity.ok("Pharmacist deleted successfully.");
    }
    
    @GetMapping("/profile/{id}")
    public ResponseEntity<PharmacistResponse> getProfile(@PathVariable Long id){

        return ResponseEntity.ok(
                pharmacistService.getPharmacistById(id)
        );

    }
}