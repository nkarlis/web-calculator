package com.personal.calculator.config;

import com.personal.calculator.service.LoginService;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;

@Component
public class UserDataInitializer {

    private final LoginService loginService;

    public UserDataInitializer(LoginService loginService) {
        this.loginService = loginService;
    }

    @EventListener(ApplicationReadyEvent.class)
    public void seedDefaultUsers() {
        loginService.ensureUser("user1", "1234");
        loginService.ensureUser("nick", "1234");
        loginService.ensureUser("myrt", "aaaa");
        loginService.ensureUser("gus", "1234");
    }
}
