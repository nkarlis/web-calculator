package com.personal.calculator.controller;

import com.personal.calculator.support.AbstractIntegrationTest;
import org.junit.jupiter.api.Test;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockHttpSession;

import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.is;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

class CalculationHistoryControllerIntegrationTest extends AbstractIntegrationTest {

    @Test
    void savesValidCalculation() throws Exception {
        MockHttpSession session = login("nick", "1234");

        mockMvc.perform(post("/api/history")
                        .with(csrf())
                        .session(session)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"calculation\":\"2+3\"}"))
                .andExpect(status().isOk())
                .andExpect(content().string("Calculation Saved"));

        mockMvc.perform(get("/api/history").session(session))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].calculation", is("2+3")))
                .andExpect(jsonPath("$[0].result", is("5.0")))
                .andExpect(jsonPath("$[0].profile", is("nick")));
    }

    @Test
    void ignoresClientSuppliedProfileOnSave() throws Exception {
        MockHttpSession session = login("nick", "1234");

        mockMvc.perform(post("/api/history")
                        .with(csrf())
                        .session(session)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"calculation\":\"1+1\",\"profile\":\"gus\"}"))
                .andExpect(status().isOk());

        mockMvc.perform(get("/api/history").session(session))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].profile", is("nick")));
    }

    @Test
    void rejectsInvalidCharacters() throws Exception {
        MockHttpSession session = login("nick", "1234");

        mockMvc.perform(post("/api/history")
                        .with(csrf())
                        .session(session)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"calculation\":\"2+3;drop\"}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("Expression contains invalid characters"))
                .andExpect(jsonPath("$.field").value("calculation"));
    }

    @Test
    void rejectsMissingCalculation() throws Exception {
        MockHttpSession session = login("nick", "1234");

        mockMvc.perform(post("/api/history")
                        .with(csrf())
                        .session(session)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("Calculation is required"))
                .andExpect(jsonPath("$.field").value("calculation"));
    }

    @Test
    void rejectsInvalidExpression() throws Exception {
        MockHttpSession session = login("nick", "1234");

        mockMvc.perform(post("/api/history")
                        .with(csrf())
                        .session(session)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"calculation\":\"2++\"}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("Expression is invalid"))
                .andExpect(jsonPath("$.field").value("calculation"));
    }

    @Test
    void returnsUserHistory() throws Exception {
        MockHttpSession session = login("nick", "1234");
        saveCalculation(session, "1+1");
        saveCalculation(session, "3*4");

        mockMvc.perform(get("/api/userHistory").session(session))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(2)));
    }

    @Test
    void returnsEmptyListForEmptyUserHistory() throws Exception {
        MockHttpSession session = login("nick", "1234");

        mockMvc.perform(get("/api/userHistory").session(session))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(0)));
    }

    @Test
    void returnsCalculationCountForSessionUserOnly() throws Exception {
        MockHttpSession nickSession = login("nick", "1234");
        saveCalculation(nickSession, "1+1");
        saveCalculation(nickSession, "2+2");

        MockHttpSession gusSession = login("gus", "1234");
        saveCalculation(gusSession, "5-1");

        mockMvc.perform(get("/api/calculationCount").session(nickSession))
                .andExpect(status().isOk())
                .andExpect(content().string("2"));

        mockMvc.perform(get("/api/calculationCount").session(gusSession))
                .andExpect(status().isOk())
                .andExpect(content().string("1"));
    }

    @Test
    void returnsPagedHistory() throws Exception {
        MockHttpSession session = login("nick", "1234");
        saveCalculation(session, "1+1");
        saveCalculation(session, "2+2");
        saveCalculation(session, "3+3");

        mockMvc.perform(get("/api/pagingHistory")
                        .param("page", "0")
                        .param("size", "2")
                        .session(session))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content", hasSize(2)))
                .andExpect(jsonPath("$.content[0].calculation").value("3+3"))
                .andExpect(jsonPath("$.content[1].calculation").value("2+2"))
                .andExpect(jsonPath("$.page").value(0))
                .andExpect(jsonPath("$.size").value(2))
                .andExpect(jsonPath("$.totalElements").value(3))
                .andExpect(jsonPath("$.totalPages").value(2));

        mockMvc.perform(get("/api/pagingHistory")
                        .param("page", "1")
                        .param("size", "2")
                        .session(session))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content", hasSize(1)))
                .andExpect(jsonPath("$.content[0].calculation").value("1+1"))
                .andExpect(jsonPath("$.page").value(1))
                .andExpect(jsonPath("$.totalElements").value(3))
                .andExpect(jsonPath("$.totalPages").value(2));
    }

    @Test
    void rejectsInvalidPagingParams() throws Exception {
        MockHttpSession session = login("nick", "1234");

        mockMvc.perform(get("/api/pagingHistory")
                        .param("page", "-1")
                        .param("size", "10")
                        .session(session))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("Page must be 0 or greater"))
                .andExpect(jsonPath("$.field").value("page"));

        mockMvc.perform(get("/api/pagingHistory")
                        .param("page", "0")
                        .param("size", "0")
                        .session(session))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("Size must be at least 1"))
                .andExpect(jsonPath("$.field").value("size"));

        mockMvc.perform(get("/api/pagingHistory")
                        .param("page", "0")
                        .param("size", "51")
                        .session(session))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("Size must be at most 50"))
                .andExpect(jsonPath("$.field").value("size"));

        mockMvc.perform(get("/api/pagingHistory")
                        .param("page", "0")
                        .param("size", "abc")
                        .session(session))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("Invalid parameter value"))
                .andExpect(jsonPath("$.field").value("size"));
    }

    @Test
    void cannotAccessOtherUsersHistory() throws Exception {
        MockHttpSession nickSession = login("nick", "1234");
        saveCalculation(nickSession, "1+1");

        MockHttpSession gusSession = login("gus", "1234");
        saveCalculation(gusSession, "9-4");

        mockMvc.perform(get("/api/userHistory").session(nickSession))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].calculation", is("1+1")));

        mockMvc.perform(get("/api/pagingHistory")
                        .param("page", "0")
                        .param("size", "10")
                        .session(gusSession))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content", hasSize(1)))
                .andExpect(jsonPath("$.content[0].calculation", is("9-4")))
                .andExpect(jsonPath("$.totalElements").value(1));
    }

    @Test
    void requiresAuthentication() throws Exception {
        mockMvc.perform(get("/api/history")).andExpect(status().isUnauthorized());
    }

    private void saveCalculation(MockHttpSession session, String calculation) throws Exception {
        String body = String.format("{\"calculation\":\"%s\"}", calculation);
        mockMvc.perform(post("/api/history")
                        .with(csrf())
                        .session(session)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk());
    }
}
