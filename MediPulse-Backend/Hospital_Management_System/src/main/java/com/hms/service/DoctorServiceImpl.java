package com.hms.service;

import java.util.stream.Collectors;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.hms.dto.DoctorRequest;
import com.hms.dto.DoctorResponse;
import com.hms.dto.UserResponse;
import com.hms.entity.Doctor;
import com.hms.entity.User;
import com.hms.enums.Role;
import com.hms.exception.ResourceAlreadyExistsException;
import com.hms.exception.ResourceNotFoundException;
import com.hms.repository.DoctorRepository;
import com.hms.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class DoctorServiceImpl implements DoctorService {

    private final UserRepository userRepository;
    private final DoctorRepository doctorRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public DoctorResponse createDoctor(DoctorRequest request) {

        if (userRepository.existsByEmail(request.getUser().getEmail())) {
            throw new ResourceAlreadyExistsException("Email already exists.");
        }

        if (userRepository.existsByMobile(request.getUser().getMobile())) {
            throw new ResourceAlreadyExistsException("Mobile number already exists.");
        }

        User user = new User();

        user.setFullName(request.getUser().getFullName());
        user.setEmail(request.getUser().getEmail());
        user.setPassword(passwordEncoder.encode(request.getUser().getPassword()));
        user.setMobile(request.getUser().getMobile());
        user.setAddress(request.getUser().getAddress());
        user.setRole(Role.DOCTOR);
        user.setActive(true);

        User savedUser = userRepository.save(user);

        Doctor doctor = new Doctor();
        doctor.setUser(savedUser);
        doctor.setSpecialization(request.getSpecialization());
        doctor.setDepartment(request.getDepartment());
        doctor.setQualification(request.getQualification());
        doctor.setExperience(request.getExperience());
        doctor.setConsultationFee(request.getConsultationFee());

        Doctor savedDoctor = doctorRepository.save(doctor);

        return mapToResponse(savedDoctor);
    }

    @Override
    public Page<DoctorResponse> getAllDoctors(int page, int size) {

        Pageable pageable = PageRequest.of(page, size);

        Page<Doctor> doctors = doctorRepository.findAll(pageable);

        return new PageImpl<>(
                doctors.getContent()
                        .stream()
                        .map(this::mapToResponse)
                        .collect(Collectors.toList()),
                pageable,
                doctors.getTotalElements());
    }

    @Override
    public Page<DoctorResponse> searchDoctors(String keyword, int page, int size) {

        Pageable pageable = PageRequest.of(page, size);

        Page<Doctor> doctors =
                doctorRepository
                        .findByUser_FullNameContainingIgnoreCaseOrUser_EmailContainingIgnoreCaseOrUser_MobileContainingIgnoreCaseOrDepartmentContainingIgnoreCaseOrSpecializationContainingIgnoreCase(
                                keyword,
                                keyword,
                                keyword,
                                keyword,
                                keyword,
                                pageable);

        return new PageImpl<>(
                doctors.getContent()
                        .stream()
                        .map(this::mapToResponse)
                        .collect(Collectors.toList()),
                pageable,
                doctors.getTotalElements());
    }

    @Override
    public DoctorResponse getDoctorById(Long id) {

        Doctor doctor = doctorRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Doctor not found with id : " + id));

        return mapToResponse(doctor);
    }

    @Override
    public DoctorResponse updateDoctor(Long id, DoctorRequest request) {

        Doctor doctor = doctorRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Doctor not found with id : " + id));

        User user = doctor.getUser();

        if (!user.getEmail().equals(request.getUser().getEmail())
                && userRepository.existsByEmail(request.getUser().getEmail())) {
            throw new ResourceAlreadyExistsException("Email already exists.");
        }

        if (!user.getMobile().equals(request.getUser().getMobile())
                && userRepository.existsByMobile(request.getUser().getMobile())) {
            throw new ResourceAlreadyExistsException("Mobile number already exists.");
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

        doctor.setSpecialization(request.getSpecialization());
        doctor.setDepartment(request.getDepartment());
        doctor.setQualification(request.getQualification());
        doctor.setExperience(request.getExperience());
        doctor.setConsultationFee(request.getConsultationFee());

        Doctor updatedDoctor = doctorRepository.save(doctor);

        return mapToResponse(updatedDoctor);
    }

    @Override
    public void deleteDoctor(Long id) {

        Doctor doctor = doctorRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Doctor not found with id : " + id));

        doctorRepository.delete(doctor);
        userRepository.delete(doctor.getUser());
    }

    private DoctorResponse mapToResponse(Doctor doctor) {

        User user = doctor.getUser();

        UserResponse userResponse = new UserResponse();
        userResponse.setUserId(user.getUserId());
        userResponse.setFullName(user.getFullName());
        userResponse.setEmail(user.getEmail());
        userResponse.setMobile(user.getMobile());
        userResponse.setAddress(user.getAddress());
        userResponse.setRole(user.getRole());
        userResponse.setActive(user.getActive());

        DoctorResponse response = new DoctorResponse();
        response.setUserId(doctor.getUserId());
        response.setUser(userResponse);
        response.setSpecialization(doctor.getSpecialization());
        response.setDepartment(doctor.getDepartment());
        response.setQualification(doctor.getQualification());
        response.setExperience(doctor.getExperience());
        response.setConsultationFee(doctor.getConsultationFee());

        return response;
    }
}