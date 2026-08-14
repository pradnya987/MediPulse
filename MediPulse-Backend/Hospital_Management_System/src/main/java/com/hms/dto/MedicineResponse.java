package com.hms.dto;

import java.time.LocalDate;

import com.hms.enums.MedicineCategory;
import com.hms.enums.MedicineStatus;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class MedicineResponse {

    private Long medicineId;

    private String medicineName;

    private String manufacturer;

    private MedicineCategory category;

    private String batchNumber;

    private Integer stockQuantity;

    private Integer minimumStock;

    private Double purchasePrice;

    private Double sellingPrice;

    private LocalDate expiryDate;

    private MedicineStatus status;

}