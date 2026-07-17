package com.personal.calculator.service;

import com.personal.calculator.exception.InvalidCalculationException;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class CalculationServiceTest {

    private final CalculationService calculationService = new CalculationService();

    @Test
    void evaluatesValidExpression() {
        assertEquals("5.0", calculationService.evaluate("2+3"));
        assertEquals("12.0", calculationService.evaluate("3*4"));
    }

    @Test
    void rejectsEmptyExpression() {
        assertThrows(InvalidCalculationException.class, () -> calculationService.evaluate("   "));
    }

    @Test
    void rejectsTooLongExpression() {
        String expression = "1+".repeat(CalculationService.MAX_EXPRESSION_LENGTH);
        assertThrows(InvalidCalculationException.class, () -> calculationService.evaluate(expression));
    }

    @Test
    void rejectsInvalidCharacters() {
        assertThrows(InvalidCalculationException.class, () -> calculationService.evaluate("2+3;drop"));
        assertThrows(InvalidCalculationException.class, () -> calculationService.evaluate("alert(1)"));
    }

    @Test
    void rejectsInvalidExpression() {
        assertThrows(InvalidCalculationException.class, () -> calculationService.evaluate("2++"));
    }
}
