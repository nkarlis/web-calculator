package com.personal.calculator.controller;

import com.personal.calculator.dto.SaveCalculationRequest;
import com.personal.calculator.model.CalculationHistoryModel;
import com.personal.calculator.service.CalculationHistoryService;
import com.personal.calculator.service.CalculationService;
import jakarta.validation.Valid;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class CalculationHistoryController {

    private static final Logger log = LoggerFactory.getLogger(CalculationHistoryController.class);
    private final CalculationHistoryService calculationHistoryService;
    private final CalculationService calculationService;

    public CalculationHistoryController(
            CalculationHistoryService calculationHistoryService, CalculationService calculationService) {
        this.calculationHistoryService = calculationHistoryService;
        this.calculationService = calculationService;
    }

    @GetMapping("/history")
    public ResponseEntity<List<CalculationHistoryModel>> getHistory(Authentication authentication) {
        String username = authentication.getName();
        return ResponseEntity.ok(calculationHistoryService.getCalculationsByProfile(username));
    }

    @PostMapping("/history")
    public ResponseEntity<String> postCalculation(
            Authentication authentication, @Valid @RequestBody SaveCalculationRequest request) {
        String username = authentication.getName();
        String result = calculationService.evaluate(request.calculation());

        CalculationHistoryModel calculation =
                new CalculationHistoryModel(request.calculation(), result, username);
        calculationHistoryService.saveCalculation(calculation);
        log.info("Received:\t{}\t{}", username, request.calculation());
        log.info("Result:\t{}", result);
        return ResponseEntity.ok("Calculation Saved");
    }

    @GetMapping("/userHistory")
    public ResponseEntity<List<CalculationHistoryModel>> getUserHistory(Authentication authentication) {
        String username = authentication.getName();
        return ResponseEntity.ok(calculationHistoryService.getCalculationsByProfile(username));
    }

    @GetMapping("/calculationCount")
    public ResponseEntity<Long> getCalculationCount(Authentication authentication) {
        String username = authentication.getName();
        return ResponseEntity.ok(calculationHistoryService.getCalculationUsernameCount(username));
    }
}
