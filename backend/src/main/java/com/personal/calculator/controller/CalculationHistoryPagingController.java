package com.personal.calculator.controller;

import com.personal.calculator.dto.PagedHistoryResponse;
import com.personal.calculator.service.CalculationHistoryPagingService;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@Validated
@RestController
@RequestMapping("/api")
public class CalculationHistoryPagingController {

    static final int MAX_PAGE_SIZE = 50;

    private static final Logger log = LoggerFactory.getLogger(CalculationHistoryPagingController.class);
    private final CalculationHistoryPagingService calculationHistoryPagingService;

    public CalculationHistoryPagingController(CalculationHistoryPagingService calculationHistoryPagingService) {
        this.calculationHistoryPagingService = calculationHistoryPagingService;
    }

    @GetMapping("/pagingHistory")
    public ResponseEntity<PagedHistoryResponse> getPagingHistory(
            Authentication authentication,
            @RequestParam @Min(value = 0, message = "Page must be 0 or greater") int page,
            @RequestParam @Min(value = 1, message = "Size must be at least 1") @Max(value = MAX_PAGE_SIZE, message = "Size must be at most 50")
                    int size) {
        String username = authentication.getName();
        log.info("page:\t{}\tsize\t{}\tuser\t{}", page, size, username);

        return ResponseEntity.ok(
                calculationHistoryPagingService.getPagingUserCalculations(page, size, username));
    }
}
