package com.hms.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PrescriptionItemResponse {

    private Long prescriptionItemId;

    private Long medicineId;

    private String medicineName;
    
    private Integer quantity;

    private String dosage;

    private String frequency;

    private String duration;

    private String instructions;
}