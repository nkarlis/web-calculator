package com.personal.calculator.dto;

import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record ApiErrorResponse(String error, String field) {

    public static ApiErrorResponse of(String error) {
        return new ApiErrorResponse(error, null);
    }

    public static ApiErrorResponse of(String error, String field) {
        return new ApiErrorResponse(error, field);
    }
}
