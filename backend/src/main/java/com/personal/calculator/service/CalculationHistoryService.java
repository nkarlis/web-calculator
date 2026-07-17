package com.personal.calculator.service;

import com.personal.calculator.model.CalculationHistoryModel;
import com.personal.calculator.repository.CalculationHistoryRepository;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class CalculationHistoryService {

    private final CalculationHistoryRepository calculationHistoryRepository;

    @Autowired
    public CalculationHistoryService(CalculationHistoryRepository calculationHistoryRepository) {
        this.calculationHistoryRepository = calculationHistoryRepository;
    }

    public List<CalculationHistoryModel> getCalculations() {
        return calculationHistoryRepository.findAll();
    }

    public List<CalculationHistoryModel> getCalculationsByProfile(String profile) {
        return calculationHistoryRepository.findByProfile(profile);
    }

    public void saveCalculation(CalculationHistoryModel calculation) {
        calculationHistoryRepository.saveAndFlush(calculation);
    }

    public long getCalculationCount() {
        return calculationHistoryRepository.count();
    }

    public long getCalculationUsernameCount(String username) {
        return calculationHistoryRepository.countByProfile(username);
    }
}
