package com.personal.calculator.security;

import com.personal.calculator.dto.ApiErrorResponse;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.web.access.AccessDeniedHandler;
import org.springframework.stereotype.Component;

@Component
public class JsonAccessDeniedHandler implements AccessDeniedHandler {

    @Override
    public void handle(
            HttpServletRequest request,
            HttpServletResponse response,
            AccessDeniedException accessDeniedException)
            throws IOException {
        String message = isMutatingRequest(request)
                ? "Invalid or missing CSRF token"
                : "Access denied";
        ApiErrorWriter.write(
                response, HttpServletResponse.SC_FORBIDDEN, ApiErrorResponse.of(message));
    }

    private boolean isMutatingRequest(HttpServletRequest request) {
        String method = request.getMethod();
        return !"GET".equalsIgnoreCase(method)
                && !"HEAD".equalsIgnoreCase(method)
                && !"OPTIONS".equalsIgnoreCase(method);
    }
}
