package com.personal.calculator.dto;

import com.personal.calculator.model.CalculationHistoryModel;
import java.util.List;
import org.springframework.data.domain.Page;

public record PagedHistoryResponse(
        List<CalculationHistoryModel> content,
        int page,
        int size,
        long totalElements,
        int totalPages) {

    public static PagedHistoryResponse from(Page<CalculationHistoryModel> page) {
        return new PagedHistoryResponse(
                page.getContent(),
                page.getNumber(),
                page.getSize(),
                page.getTotalElements(),
                page.getTotalPages());
    }
}
