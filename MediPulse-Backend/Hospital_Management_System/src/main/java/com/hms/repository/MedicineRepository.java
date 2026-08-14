package com.hms.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.hms.entity.Medicine;
import com.hms.enums.MedicineCategory;
import com.hms.enums.MedicineStatus;

public interface MedicineRepository extends JpaRepository<Medicine, Long> {

    Optional<Medicine> findByMedicineName(String medicineName);

    Optional<Medicine> findByBatchNumber(String batchNumber);

    List<Medicine> findByCategory(MedicineCategory category);

    List<Medicine> findByStatus(MedicineStatus status);

    List<Medicine> findByStockQuantityLessThanEqual(Integer stockQuantity);

    boolean existsByMedicineName(String medicineName);

    boolean existsByBatchNumber(String batchNumber);

    List<Medicine> findByMedicineNameContainingIgnoreCase(String medicineName);

    long count();

    // Low Stock Medicines
    @Query("""
            SELECT m
            FROM Medicine m
            WHERE m.stockQuantity <= m.minimumStock
            """)
    List<Medicine> findLowStockMedicines();
}