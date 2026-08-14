package com.hms.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class BillItemResponse {

    private Long billItemId;

    private Long medicineId;

    private String medicineName;

    private Integer quantity;

    private Double unitPrice;

    private Double totalPrice;
}