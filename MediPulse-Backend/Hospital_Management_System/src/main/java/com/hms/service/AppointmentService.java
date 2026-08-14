package com.hms.service;

import java.util.List;

import com.hms.dto.AppointmentRequest;
import com.hms.dto.AppointmentResponse;

public interface AppointmentService {

    AppointmentResponse bookAppointment(AppointmentRequest request);

    List<AppointmentResponse> getAllAppointments();

    AppointmentResponse getAppointmentById(Long id);

    List<AppointmentResponse> getAppointmentsByDoctor(Long doctorId);

    List<AppointmentResponse> getAppointmentsByPatient(Long patientId);

    AppointmentResponse updateAppointment(Long id, AppointmentRequest request);

    void cancelAppointment(Long id);
}