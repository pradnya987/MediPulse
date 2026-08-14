package com.hms.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class PharmacistDashboardResponse {

    private long totalMedicines;

    private long totalPrescriptions;

    private long lowStockMedicines;
}