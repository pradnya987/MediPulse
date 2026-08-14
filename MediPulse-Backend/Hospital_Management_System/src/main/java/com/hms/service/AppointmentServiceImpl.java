package com.hms.service;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.hms.dto.AppointmentRequest;
import com.hms.dto.AppointmentResponse;
import com.hms.entity.Appointment;
import com.hms.entity.Doctor;
import com.hms.entity.Patient;
import com.hms.enums.AppointmentStatus;
import com.hms.exception.ResourceNotFoundException;
import com.hms.repository.AppointmentRepository;
import com.hms.repository.DoctorRepository;
import com.hms.repository.PatientRepository;
import com.hms.client.NotificationClient;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class AppointmentServiceImpl implements AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final DoctorRepository doctorRepository;
    private final PatientRepository patientRepository;
    private final NotificationClient notificationClient;
   

    @Override
    public AppointmentResponse bookAppointment(AppointmentRequest request) {

        Patient patient = patientRepository.findById(request.getPatientId())
                .orElseThrow(() -> new ResourceNotFoundException("Patient not found."));

        Doctor doctor = doctorRepository.findById(request.getDoctorId())
                .orElseThrow(() -> new ResourceNotFoundException("Doctor not found."));

        if (appointmentRepository.existsByDoctorAndAppointmentDateAndAppointmentTime(
                doctor,
                request.getAppointmentDate(),
                request.getAppointmentTime())) {

            throw new RuntimeException(
                    "Doctor already has an appointment at this time.");
        }

        Appointment appointment = new Appointment();

        appointment.setAppointmentNumber(generateAppointmentNumber());
        appointment.setPatient(patient);
        appointment.setDoctor(doctor);
        appointment.setAppointmentDate(request.getAppointmentDate());
        appointment.setAppointmentTime(request.getAppointmentTime());
        appointment.setSymptoms(request.getSymptoms());
        appointment.setConsultationFee(doctor.getConsultationFee());
        appointment.setStatus(AppointmentStatus.BOOKED);

        appointment.setTokenNumber(
                generateTokenNumber(
                        doctor,
                        request.getAppointmentDate()));

        Appointment savedAppointment = appointmentRepository.save(appointment);

     // Send appointment confirmation email
     notificationClient.sendEmail(
             patient.getUser().getEmail(),
             "Appointment Confirmed",
             "Dear " + patient.getUser().getFullName()
                     + ", your appointment has been successfully booked. "
                     + "Appointment Number: " + savedAppointment.getAppointmentNumber()
                     + ", Date: " + savedAppointment.getAppointmentDate()
                     + ", Time: " + savedAppointment.getAppointmentTime()
                     + ", Doctor: " + doctor.getUser().getFullName()
     );

     return mapToResponse(savedAppointment);
    }

    @Override
    public List<AppointmentResponse> getAllAppointments() {

        return appointmentRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public AppointmentResponse getAppointmentById(Long id) {

        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Appointment not found."));

        return mapToResponse(appointment);
    }

    @Override
    public List<AppointmentResponse> getAppointmentsByDoctor(Long doctorId) {

        Doctor doctor = doctorRepository.findById(doctorId)
                .orElseThrow(() -> new ResourceNotFoundException("Doctor not found."));

        return appointmentRepository.findByDoctor(doctor)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<AppointmentResponse> getAppointmentsByPatient(Long patientId) {

        Patient patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new ResourceNotFoundException("Patient not found."));

        return appointmentRepository.findByPatient(patient)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    
    
    
    
    @Override
    public AppointmentResponse updateAppointment(Long id, AppointmentRequest request) {

        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Appointment not found."));

        Doctor doctor = doctorRepository.findById(request.getDoctorId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Doctor not found."));

        Patient patient = patientRepository.findById(request.getPatientId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Patient not found."));

        // Prevent duplicate appointment slot
        boolean slotChanged =
                !appointment.getDoctor().getUserId().equals(doctor.getUserId())
                        || !appointment.getAppointmentDate().equals(request.getAppointmentDate())
                        || !appointment.getAppointmentTime().equals(request.getAppointmentTime());

        if (slotChanged &&
                appointmentRepository.existsByDoctorAndAppointmentDateAndAppointmentTime(
                        doctor,
                        request.getAppointmentDate(),
                        request.getAppointmentTime())) {

            throw new RuntimeException(
                    "Doctor already has an appointment at this time.");
        }

        appointment.setDoctor(doctor);
        appointment.setPatient(patient);
        appointment.setAppointmentDate(request.getAppointmentDate());
        appointment.setAppointmentTime(request.getAppointmentTime());
        appointment.setSymptoms(request.getSymptoms());

        // Update consultation fee if doctor changes
        appointment.setConsultationFee(doctor.getConsultationFee());

        // Regenerate token if doctor/date changes
        if (slotChanged) {
            appointment.setTokenNumber(
                    generateTokenNumber(
                            doctor,
                            request.getAppointmentDate()));
        }

        Appointment updatedAppointment = appointmentRepository.save(appointment);

        return mapToResponse(updatedAppointment);
    }

    @Override
    public void cancelAppointment(Long id) {

        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Appointment not found."));

        appointment.setStatus(AppointmentStatus.CANCELLED);

        appointmentRepository.save(appointment);
    }

    private String generateAppointmentNumber() {

        String appointmentNumber;

        do {
            appointmentNumber = "APT-" +
                    UUID.randomUUID()
                            .toString()
                            .substring(0, 8)
                            .toUpperCase();

        } while (appointmentRepository.existsByAppointmentNumber(appointmentNumber));

        return appointmentNumber;
    }

    private Integer generateTokenNumber(Doctor doctor, LocalDate date) {

        List<Appointment> appointments =
                appointmentRepository.findByDoctorAndAppointmentDate(
                        doctor,
                        date);

        return appointments.size() + 1;
    }

    private AppointmentResponse mapToResponse(Appointment appointment) {

        AppointmentResponse response = new AppointmentResponse();

        response.setAppointmentId(appointment.getAppointmentId());
        response.setAppointmentNumber(appointment.getAppointmentNumber());

        response.setPatientId(appointment.getPatient().getUserId());
        response.setPatientName(appointment.getPatient().getUser().getFullName());

        response.setDoctorId(appointment.getDoctor().getUserId());
        response.setDoctorName(appointment.getDoctor().getUser().getFullName());

        response.setSpecialization(appointment.getDoctor().getSpecialization());

        response.setAppointmentDate(appointment.getAppointmentDate());
        response.setAppointmentTime(appointment.getAppointmentTime());

        response.setTokenNumber(appointment.getTokenNumber());
        response.setStatus(appointment.getStatus());
        response.setSymptoms(appointment.getSymptoms());
        response.setConsultationFee(appointment.getConsultationFee());

        return response;
    }
}
    