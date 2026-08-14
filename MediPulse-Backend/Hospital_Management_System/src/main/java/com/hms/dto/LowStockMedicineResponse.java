package com.hms.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class LowStockMedicineResponse {

    private Long medicineId;

    private String medicineName;

    private String manufacturer;

    private String batchNumber;

    private Integer stockQuantity;

    private Integer minimumStock;

    private String status;
}