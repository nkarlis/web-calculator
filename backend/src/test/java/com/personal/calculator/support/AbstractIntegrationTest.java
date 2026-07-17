package com.personal.calculator.support;

import com.personal.calculator.CalculatorApplication;
import com.personal.calculator.repository.CalculationHistoryRepository;
import org.junit.jupiter.api.BeforeEach;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockHttpSession;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest(classes = CalculatorApplication.class)
@AutoConfigureMockMvc
@ActiveProfiles("test")
public abstract class AbstractIntegrationTest {

    @Autowired
    protected MockMvc mockMvc;

    @Autowired
    private CalculationHistoryRepository calculationHistoryRepository;

    @BeforeEach
    void clearCalculationHistory() {
        calculationHistoryRepository.deleteAll();
    }

    protected MockHttpSession login(String username, String password) throws Exception {
        MockHttpSession session = new MockHttpSession();
        String body = String.format("{\"username\":\"%s\",\"password\":\"%s\"}", username, password);
        mockMvc.perform(post("/auth/login")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body)
                        .session(session))
                .andExpect(status().isOk());
        return session;
    }
}
