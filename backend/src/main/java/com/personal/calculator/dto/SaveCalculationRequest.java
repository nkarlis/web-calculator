package com.personal.calculator.dto;

import jakarta.validation.constraints.NotBlank;

public record SaveCalculationRequest(@NotBlank(message = "Calculation is required") String calculation) {}
