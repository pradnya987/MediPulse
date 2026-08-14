package com.hms.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.hms.entity.Bill;
import com.hms.entity.BillItem;

public interface BillItemRepository extends JpaRepository<BillItem, Long> {

    List<BillItem> findByBill(Bill bill);

}