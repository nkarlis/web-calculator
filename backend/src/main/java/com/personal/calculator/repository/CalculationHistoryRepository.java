package com.personal.calculator.repository;

import com.personal.calculator.model.CalculationHistoryModel;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CalculationHistoryRepository extends JpaRepository<CalculationHistoryModel, Long> {
    List<CalculationHistoryModel> findByProfile(String profile);

    long countByProfile(String username);
}
