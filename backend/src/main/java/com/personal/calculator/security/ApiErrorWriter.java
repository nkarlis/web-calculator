package com.personal.calculator.security;

import com.personal.calculator.dto.ApiErrorResponse;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import org.springframework.http.MediaType;

final class ApiErrorWriter {

    private ApiErrorWriter() {}

    static void write(HttpServletResponse response, int status, ApiErrorResponse body) throws IOException {
        response.setStatus(status);
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        response.getWriter().write(toJson(body));
    }

    private static String toJson(ApiErrorResponse body) {
        StringBuilder json = new StringBuilder("{\"error\":").append(quote(body.error()));
        if (body.field() != null) {
            json.append(",\"field\":").append(quote(body.field()));
        }
        json.append("}");
        return json.toString();
    }

    private static String quote(String value) {
        return "\"" + value.replace("\\", "\\\\").replace("\"", "\\\"") + "\"";
    }
}
