package com.hms.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.hms.dto.PrescriptionItemRequest;
import com.hms.dto.PrescriptionItemResponse;
import com.hms.dto.PrescriptionRequest;
import com.hms.dto.PrescriptionResponse;
import com.hms.entity.Appointment;
import com.hms.entity.Doctor;
import com.hms.entity.Medicine;
import com.hms.entity.Patient;
import com.hms.entity.Prescription;
import com.hms.entity.PrescriptionItem;
import com.hms.enums.AppointmentStatus;
import com.hms.exception.ResourceNotFoundException;
import com.hms.repository.AppointmentRepository;
import com.hms.repository.DoctorRepository;
import com.hms.repository.MedicineRepository;
import com.hms.repository.PatientRepository;
import com.hms.repository.PrescriptionRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class PrescriptionServiceImpl implements PrescriptionService {

    private final PrescriptionRepository prescriptionRepository;

    private final AppointmentRepository appointmentRepository;

    private final DoctorRepository doctorRepository;

    private final PatientRepository patientRepository;

    private final MedicineRepository medicineRepository;

    @Override
    public PrescriptionResponse createPrescription(
            PrescriptionRequest request) {

        Appointment appointment =
                appointmentRepository.findById(
                        request.getAppointmentId())
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Appointment not found"));

        Doctor doctor =
                doctorRepository.findById(
                        request.getDoctorId())
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Doctor not found"));

        Patient patient =
                patientRepository.findById(
                        request.getPatientId())
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Patient not found"));

        if (!prescriptionRepository
                .findByAppointmentAppointmentId(
                        request.getAppointmentId())
                .isEmpty()) {

            throw new IllegalStateException(
                    "Prescription already exists for this appointment.");
        }

        if (!appointment.getDoctor()
                .getUserId()
                .equals(request.getDoctorId())) {

            throw new IllegalArgumentException(
                    "Doctor does not belong to this appointment.");
        }

        if (!appointment.getPatient()
                .getUserId()
                .equals(request.getPatientId())) {

            throw new IllegalArgumentException(
                    "Patient does not belong to this appointment.");
        }

        Prescription prescription = new Prescription();

        prescription.setAppointment(appointment);
        prescription.setDoctor(doctor);
        prescription.setPatient(patient);

        prescription.setPrescriptionDate(
                request.getPrescriptionDate());

        prescription.setDiagnosis(
                request.getDiagnosis());

        prescription.setNotes(
                request.getNotes());

        List<PrescriptionItem> items =
                new ArrayList<>();
        
        for (PrescriptionItemRequest itemRequest :
            request.getPrescriptionItems()) {

        Medicine medicine =
                medicineRepository.findById(
                        itemRequest.getMedicineId())
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Medicine not found with ID : "
                                        + itemRequest.getMedicineId()));

        PrescriptionItem item =
                new PrescriptionItem();

        item.setPrescription(
                prescription);

        item.setMedicine(
                medicine);

        item.setQuantity(
                itemRequest.getQuantity());

        item.setDosage(
                itemRequest.getDosage());
        item.setFrequency(
                itemRequest.getFrequency());

        item.setDuration(
                itemRequest.getDuration());

        item.setInstructions(
                itemRequest.getInstructions());

        items.add(item);
    }

    prescription.setPrescriptionItems(items);

    Prescription saved =
            prescriptionRepository.save(
                    prescription);

    // Mark appointment as completed
    appointment.setStatus(
            AppointmentStatus.COMPLETED);

    appointmentRepository.save(
            appointment);

    return mapToResponse(saved);
}

@Override
@Transactional(readOnly = true)
public List<PrescriptionResponse> getAllPrescriptions() {

    return prescriptionRepository.findAll()
            .stream()
            .map(this::mapToResponse)
            .toList();
}

@Override
@Transactional(readOnly = true)
public PrescriptionResponse getPrescriptionById(
        Long prescriptionId) {

    Prescription prescription =
            prescriptionRepository.findById(
                    prescriptionId)
            .orElseThrow(() ->
                    new ResourceNotFoundException(
                            "Prescription not found with ID : "
                                    + prescriptionId));

    return mapToResponse(
            prescription);
}

@Override
@Transactional(readOnly = true)
public List<PrescriptionResponse> getPrescriptionsByDoctor(
        Long doctorId) {

    doctorRepository.findById(
            doctorId)
            .orElseThrow(() ->
                    new ResourceNotFoundException(
                            "Doctor not found with ID : "
                                    + doctorId));

    return prescriptionRepository
            .findByDoctorUserId(
                    doctorId)
            .stream()
            .map(this::mapToResponse)
            .toList();
}

@Override
@Transactional(readOnly = true)
public List<PrescriptionResponse> getPrescriptionsByPatient(
        Long patientId) {

    patientRepository.findById(
            patientId)
            .orElseThrow(() ->
                    new ResourceNotFoundException(
                            "Patient not found with ID : "
                                    + patientId));

    return prescriptionRepository
            .findByPatientUserId(
                    patientId)
            .stream()
            .map(this::mapToResponse)
            .toList();
}

@Override
@Transactional(readOnly = true)
public List<PrescriptionResponse> getPrescriptionsByAppointment(
        Long appointmentId) {

    appointmentRepository.findById(
            appointmentId)
            .orElseThrow(() ->
                    new ResourceNotFoundException(
                            "Appointment not found with ID : "
                                    + appointmentId));

    return prescriptionRepository
            .findByAppointmentAppointmentId(
                    appointmentId)
            .stream()
            .map(this::mapToResponse)
            .toList();
}

@Override
@Transactional(readOnly = true)
public PrescriptionResponse getPrescriptionByAppointmentId(
        Long appointmentId) {

    Prescription prescription =
            prescriptionRepository
                    .findFirstByAppointmentAppointmentId(
                            appointmentId)
                    .orElseThrow(() ->
                            new ResourceNotFoundException(
                                    "Prescription not found for appointment ID : "
                                            + appointmentId));

    return mapToResponse(
            prescription);
}

@Override
public void deletePrescription(
        Long prescriptionId) {

    Prescription prescription =
            prescriptionRepository.findById(
                    prescriptionId)
            .orElseThrow(() ->
                    new ResourceNotFoundException(
                            "Prescription not found with ID : "
                                    + prescriptionId));

    prescriptionRepository.delete(
            prescription);
}

private PrescriptionResponse mapToResponse(
        Prescription prescription) {

    PrescriptionResponse response =
            new PrescriptionResponse();

    response.setPrescriptionId(
            prescription.getPrescriptionId());

    response.setAppointmentId(
            prescription.getAppointment()
                    .getAppointmentId());

    response.setDoctorId(
            prescription.getDoctor()
                    .getUserId());

    response.setDoctorName(
            prescription.getDoctor()
                    .getUser()
                    .getFullName());

    response.setPatientId(
            prescription.getPatient()
                    .getUserId());

    response.setPatientName(
            prescription.getPatient()
                    .getUser()
                    .getFullName());

    response.setPrescriptionDate(
            prescription.getPrescriptionDate());

    response.setDiagnosis(
            prescription.getDiagnosis());

    response.setNotes(
            prescription.getNotes());

    List<PrescriptionItemResponse> itemResponses =
            prescription.getPrescriptionItems()
                    .stream()
                    .map(this::mapPrescriptionItem)
                    .toList();

    response.setPrescriptionItems(
            itemResponses);

    return response;
}

private PrescriptionItemResponse mapPrescriptionItem(
        PrescriptionItem item) {

    PrescriptionItemResponse response =
            new PrescriptionItemResponse();

    response.setPrescriptionItemId(
            item.getPrescriptionItemId());

    response.setMedicineId(
            item.getMedicine()
                    .getMedicineId());

    response.setMedicineName(
            item.getMedicine()
                    .getMedicineName());

    response.setQuantity(
            item.getQuantity());

    response.setDosage(
            item.getDosage());

    response.setFrequency(
            item.getFrequency());

    response.setDuration(
            item.getDuration());

    response.setInstructions(
            item.getInstructions());

    return response;
}

}