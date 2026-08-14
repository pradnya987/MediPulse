package com.hms.service;

import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.hms.dto.PatientRegistrationRequest;
import com.hms.dto.PatientResponse;
import com.hms.entity.Appointment;
import com.hms.entity.Doctor;
import com.hms.entity.Patient;
import com.hms.entity.User;
import com.hms.enums.Role;
import com.hms.exception.ResourceAlreadyExistsException;
import com.hms.exception.ResourceNotFoundException;
import com.hms.repository.AppointmentRepository;
import com.hms.repository.DoctorRepository;
import com.hms.repository.PatientRepository;
import com.hms.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class PatientServiceImpl implements PatientService {

    private final UserRepository userRepository;

    private final PatientRepository patientRepository;

    private final DoctorRepository doctorRepository;

    private final AppointmentRepository appointmentRepository;

    private final PasswordEncoder passwordEncoder;

    @Override
    public PatientResponse registerPatient(
            PatientRegistrationRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {

            throw new ResourceAlreadyExistsException(
                    "Email already exists."
            );

        }

        if (userRepository.existsByMobile(request.getMobile())) {

            throw new ResourceAlreadyExistsException(
                    "Mobile number already exists."
            );

        }

        User user = new User();

        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPassword(
                passwordEncoder.encode(request.getPassword()));
        user.setMobile(request.getMobile());
        user.setAddress(request.getAddress());
        user.setRole(Role.PATIENT);
        user.setActive(true);

        User savedUser = userRepository.save(user);

        Patient patient = new Patient();

        patient.setUser(savedUser);
        patient.setPatientCode(generatePatientCode());
        patient.setDateOfBirth(request.getDateOfBirth());
        patient.setGender(request.getGender());
        patient.setBloodGroup(request.getBloodGroup());
        patient.setEmergencyContact(request.getEmergencyContact());
        patient.setAllergies(request.getAllergies());

        Patient savedPatient =
                patientRepository.save(patient);

        return mapToResponse(savedPatient);

    }
    
    @Override
    public List<PatientResponse> getAllPatients() {

        return patientRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());

    }

    @Override
    public PatientResponse getPatientById(Long id) {

        Patient patient =
                patientRepository.findById(id)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Patient not found with id : " + id
                                ));

        return mapToResponse(patient);

    }

    // ==========================================================
    // Get Patients Assigned To Doctor
    // ==========================================================

    @Override
    public List<PatientResponse> getPatientsByDoctor(Long doctorId) {

        Doctor doctor =
                doctorRepository.findById(doctorId)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Doctor not found with id : " + doctorId
                                ));

        List<Appointment> appointments =
                appointmentRepository.findByDoctor(doctor);

        Set<Long> patientIds = new HashSet<>();

        return appointments.stream()

                .map(Appointment::getPatient)

                .filter(patient ->
                        patientIds.add(patient.getUser().getUserId()))

                .map(this::mapToResponse)

                .collect(Collectors.toList());

    }

    @Override
    public PatientResponse updatePatient(
            Long id,
            PatientRegistrationRequest request) {

        Patient patient =
                patientRepository.findById(id)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Patient not found with id : " + id
                                ));

        User user = patient.getUser();

        if (!user.getEmail().equals(request.getEmail())
                && userRepository.existsByEmail(request.getEmail())) {

            throw new ResourceAlreadyExistsException(
                    "Email already exists."
            );

        }

        if (!user.getMobile().equals(request.getMobile())
                && userRepository.existsByMobile(request.getMobile())) {

            throw new ResourceAlreadyExistsException(
                    "Mobile number already exists."
            );

        }

        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());

        if (request.getPassword() != null
                && !request.getPassword().isBlank()) {

            user.setPassword(
                    passwordEncoder.encode(request.getPassword())
            );

        }

        user.setMobile(request.getMobile());
        user.setAddress(request.getAddress());

        userRepository.save(user);

        patient.setDateOfBirth(request.getDateOfBirth());
        patient.setGender(request.getGender());
        patient.setBloodGroup(request.getBloodGroup());
        patient.setEmergencyContact(request.getEmergencyContact());
        patient.setAllergies(request.getAllergies());

        Patient updatedPatient =
                patientRepository.save(patient);

        return mapToResponse(updatedPatient);

    }
    
    @Override
    public void deletePatient(Long id) {

        Patient patient =
                patientRepository.findById(id)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Patient not found with id : " + id
                                ));

        patientRepository.delete(patient);

        userRepository.delete(patient.getUser());

    }

    @Override
    public List<PatientResponse> searchPatients(String keyword) {

        return patientRepository.findAll()
                .stream()
                .filter(patient ->

                        patient.getPatientCode()
                                .toLowerCase()
                                .contains(keyword.toLowerCase())

                                ||

                                patient.getUser()
                                        .getFullName()
                                        .toLowerCase()
                                        .contains(keyword.toLowerCase())

                                ||

                                patient.getUser()
                                        .getEmail()
                                        .toLowerCase()
                                        .contains(keyword.toLowerCase())

                )
                .map(this::mapToResponse)
                .collect(Collectors.toList());

    }

    private PatientResponse mapToResponse(Patient patient) {

        PatientResponse response = new PatientResponse();

        User user = patient.getUser();

        response.setUserId(user.getUserId());
        response.setPatientCode(patient.getPatientCode());
        response.setFullName(user.getFullName());
        response.setEmail(user.getEmail());
        response.setMobile(user.getMobile());
        response.setAddress(user.getAddress());

        response.setDateOfBirth(patient.getDateOfBirth());
        response.setGender(patient.getGender());
        response.setBloodGroup(patient.getBloodGroup());
        response.setEmergencyContact(patient.getEmergencyContact());
        response.setAllergies(patient.getAllergies());

        return response;

    }
    
    private String generatePatientCode() {

        return "PAT-" +
                UUID.randomUUID()
                        .toString()
                        .substring(0, 8)
                        .toUpperCase();

    }

}