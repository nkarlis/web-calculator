package com.personal.calculator.repository;

import com.personal.calculator.model.CalculationHistoryModel;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.repository.PagingAndSortingRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CalculationHistoryPagingRepository
        extends PagingAndSortingRepository<CalculationHistoryModel, Long> {

    Page<CalculationHistoryModel> findAll(Pageable pageable);

    Page<CalculationHistoryModel> findAllByProfile(String username, Pageable pageable);
}
