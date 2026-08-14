package com.hms.billing.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.hms.billing.entity.Bill;
import com.hms.billing.enums.BillType;
import com.hms.billing.enums.PaymentStatus;

public interface BillRepository extends JpaRepository<Bill, Long> {

    Optional<Bill> findByBillNumber(String billNumber);

    List<Bill> findByPatientId(Long patientId);

    List<Bill> findByBillType(BillType billType);

    List<Bill> findByPaymentStatus(PaymentStatus paymentStatus);

}