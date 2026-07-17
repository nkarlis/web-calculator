package com.personal.calculator.service;

import com.personal.calculator.dto.PagedHistoryResponse;
import com.personal.calculator.repository.CalculationHistoryPagingRepository;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

@Service
public class CalculationHistoryPagingService {

    private final CalculationHistoryPagingRepository calculationHistoryPagingRepository;

    public CalculationHistoryPagingService(
            CalculationHistoryPagingRepository calculationHistoryPagingRepository) {
        this.calculationHistoryPagingRepository = calculationHistoryPagingRepository;
    }

    public PagedHistoryResponse getPagingUserCalculations(int page, int size, String username) {
        PageRequest pageRequest =
                PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "timestamp"));
        return PagedHistoryResponse.from(
                calculationHistoryPagingRepository.findAllByProfile(username, pageRequest));
    }
}
