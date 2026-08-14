package com.hms.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.hms.dto.PharmacistRequest;
import com.hms.dto.PharmacistResponse;
import com.hms.dto.UserResponse;
import com.hms.entity.Pharmacist;
import com.hms.entity.User;
import com.hms.enums.Role;
import com.hms.exception.ResourceAlreadyExistsException;
import com.hms.exception.ResourceNotFoundException;
import com.hms.repository.PharmacistRepository;
import com.hms.repository.UserRepository;
import com.hms.repository.MedicineRepository;
import com.hms.repository.PrescriptionRepository;
import com.hms.dto.PharmacistDashboardResponse;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class PharmacistServiceImpl implements PharmacistService {

    private final PharmacistRepository pharmacistRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final MedicineRepository medicineRepository;
    private final PrescriptionRepository prescriptionRepository;

    @Override
    public PharmacistResponse createPharmacist(PharmacistRequest request) {

        if (request.getUser().getPassword() == null
                || request.getUser().getPassword().isBlank()) {

            throw new IllegalArgumentException("Password is required.");
        }

        if (request.getUser().getRole() != Role.PHARMACIST) {

            throw new IllegalArgumentException("Role must be PHARMACIST.");
        }

        if (userRepository.existsByEmail(request.getUser().getEmail())) {
            throw new ResourceAlreadyExistsException("Email already exists.");
        }

        if (userRepository.existsByMobile(request.getUser().getMobile())) {
            throw new ResourceAlreadyExistsException("Mobile number already exists.");
        }

        if (pharmacistRepository.existsByLicenseNumber(request.getLicenseNumber())) {
            throw new ResourceAlreadyExistsException("License number already exists.");
        }

        User user = new User();

        user.setFullName(request.getUser().getFullName());
        user.setEmail(request.getUser().getEmail());
        user.setPassword(passwordEncoder.encode(request.getUser().getPassword()));
        user.setMobile(request.getUser().getMobile());
        user.setAddress(request.getUser().getAddress());
        user.setRole(Role.PHARMACIST);
        user.setActive(true);

        User savedUser = userRepository.save(user);

        Pharmacist pharmacist = new Pharmacist();

        pharmacist.setUser(savedUser);
        pharmacist.setQualification(request.getQualification());
        pharmacist.setLicenseNumber(request.getLicenseNumber());
        pharmacist.setExperience(request.getExperience());
        pharmacist.setCounterNumber(request.getCounterNumber());

        Pharmacist savedPharmacist = pharmacistRepository.save(pharmacist);

        return mapToResponse(savedPharmacist);
    }

    @Override
    public List<PharmacistResponse> getAllPharmacists() {

        return pharmacistRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public PharmacistResponse getPharmacistById(Long id) {

        Pharmacist pharmacist = pharmacistRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Pharmacist not found with id : " + id));

        return mapToResponse(pharmacist);
    }

    @Override
    public PharmacistResponse updatePharmacist(Long id, PharmacistRequest request) {

        Pharmacist pharmacist = pharmacistRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Pharmacist not found with id : " + id));

        User user = pharmacist.getUser();

        if (!user.getEmail().equals(request.getUser().getEmail())
                && userRepository.existsByEmail(request.getUser().getEmail())) {

            throw new ResourceAlreadyExistsException("Email already exists.");
        }

        if (!user.getMobile().equals(request.getUser().getMobile())
                && userRepository.existsByMobile(request.getUser().getMobile())) {

            throw new ResourceAlreadyExistsException("Mobile number already exists.");
        }

        if (!pharmacist.getLicenseNumber().equals(request.getLicenseNumber())
                && pharmacistRepository.existsByLicenseNumber(request.getLicenseNumber())) {

            throw new ResourceAlreadyExistsException("License number already exists.");
        }

        user.setFullName(request.getUser().getFullName());
        user.setEmail(request.getUser().getEmail());

        if (request.getUser().getPassword() != null
                && !request.getUser().getPassword().isBlank()) {

            user.setPassword(passwordEncoder.encode(request.getUser().getPassword()));
        }

        user.setMobile(request.getUser().getMobile());
        user.setAddress(request.getUser().getAddress());

        userRepository.save(user);

        pharmacist.setQualification(request.getQualification());
        pharmacist.setLicenseNumber(request.getLicenseNumber());
        pharmacist.setExperience(request.getExperience());
        pharmacist.setCounterNumber(request.getCounterNumber());

        Pharmacist updatedPharmacist = pharmacistRepository.save(pharmacist);

        return mapToResponse(updatedPharmacist);
    }

    @Override
    public void deletePharmacist(Long id) {

        Pharmacist pharmacist = pharmacistRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Pharmacist not found with id : " + id));

        pharmacistRepository.delete(pharmacist);

        userRepository.delete(pharmacist.getUser());
    }

    private PharmacistResponse mapToResponse(Pharmacist pharmacist) {

        User user = pharmacist.getUser();

        UserResponse userResponse = new UserResponse();

        userResponse.setUserId(user.getUserId());
        userResponse.setFullName(user.getFullName());
        userResponse.setEmail(user.getEmail());
        userResponse.setMobile(user.getMobile());
        userResponse.setAddress(user.getAddress());
        userResponse.setRole(user.getRole());
        userResponse.setActive(user.getActive());

        PharmacistResponse response = new PharmacistResponse();

        response.setUserId(pharmacist.getUserId());
        response.setUser(userResponse);
        response.setQualification(pharmacist.getQualification());
        response.setLicenseNumber(pharmacist.getLicenseNumber());
        response.setExperience(pharmacist.getExperience());
        response.setCounterNumber(pharmacist.getCounterNumber());

        return response;
    }
    
    @Override
    public PharmacistDashboardResponse getDashboardStats() {

        long totalMedicines = medicineRepository.count();

        long totalPrescriptions = prescriptionRepository.count();

        long lowStockMedicines =
                medicineRepository.findLowStockMedicines().size();

        return new PharmacistDashboardResponse(
                totalMedicines,
                totalPrescriptions,
                lowStockMedicines
        );
    }
}