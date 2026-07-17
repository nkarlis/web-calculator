package com.personal.calculator.service;

import com.personal.calculator.exception.InvalidCalculationException;
import java.util.regex.Pattern;
import net.objecthunter.exp4j.Expression;
import net.objecthunter.exp4j.ExpressionBuilder;
import org.springframework.stereotype.Service;

@Service
public class CalculationService {

    static final int MAX_EXPRESSION_LENGTH = 64;
    private static final Pattern ALLOWED_CHARACTERS = Pattern.compile("^[0-9+\\-*/().\\s]+$");

    public String evaluate(String expression) {
        if (expression == null || expression.isBlank()) {
            throw new InvalidCalculationException("Expression is empty");
        }

        String normalized = expression.replaceAll("\\s+", "");
        if (normalized.length() > MAX_EXPRESSION_LENGTH) {
            throw new InvalidCalculationException("Expression is too long");
        }
        if (!ALLOWED_CHARACTERS.matcher(normalized).matches()) {
            throw new InvalidCalculationException("Expression contains invalid characters");
        }

        try {
            Expression builtExpression = new ExpressionBuilder(normalized).build();
            Double result = builtExpression.evaluate();
            if (result == null || !Double.isFinite(result)) {
                throw new InvalidCalculationException("Expression result is not finite");
            }
            return String.valueOf(result);
        } catch (InvalidCalculationException e) {
            throw e;
        } catch (Exception e) {
            throw new InvalidCalculationException("Expression is invalid");
        }
    }
}
