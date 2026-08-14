package com.hms.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ReportResponse {

    // =========================
    // Appointment Statistics
    // =========================

    private Long totalAppointments;

    private Long completedAppointments;

    private Long bookedAppointments;

    private Long cancelledAppointments;


    // =========================
    // Patient / Doctor Statistics
    // =========================

    private Long totalPatients;

    private Long totalDoctors;


    // =========================
    // Medicine Statistics
    // =========================

    private Long totalMedicines;

    private Long lowStockMedicines;


    // =========================
    // Billing Statistics
    // =========================

    private Double totalRevenue;

    private Double paidRevenue;

    private Double pendingRevenue;

}