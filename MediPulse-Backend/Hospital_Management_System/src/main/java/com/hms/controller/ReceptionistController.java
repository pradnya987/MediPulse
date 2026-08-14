package com.hms.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import com.hms.dto.ReceptionistRequest;
import com.hms.dto.ReceptionistResponse;
import com.hms.service.ReceptionistService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/receptionists")
@RequiredArgsConstructor
@Validated
public class ReceptionistController {

    private final ReceptionistService receptionistService;

    @PostMapping
    public ResponseEntity<ReceptionistResponse> createReceptionist(
            @Valid @RequestBody ReceptionistRequest request) {

        return new ResponseEntity<>(
                receptionistService.createReceptionist(request),
                HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<ReceptionistResponse>> getAllReceptionists() {

        return ResponseEntity.ok(
                receptionistService.getAllReceptionists());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ReceptionistResponse> getReceptionistById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                receptionistService.getReceptionistById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ReceptionistResponse> updateReceptionist(
            @PathVariable Long id,
            @Valid @RequestBody ReceptionistRequest request) {

        return ResponseEntity.ok(
                receptionistService.updateReceptionist(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteReceptionist(
            @PathVariable Long id) {

        receptionistService.deleteReceptionist(id);

        return ResponseEntity.ok("Receptionist deleted successfully.");
    }
}