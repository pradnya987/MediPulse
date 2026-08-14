package com.hms.dto;

import java.util.List;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class DashboardResponse {

    private Long totalDoctors;

    private Long totalPatients;

    private Long totalMedicines;

    private Long totalAppointments;

    private List<LowStockMedicineResponse> lowStockMedicines;
}