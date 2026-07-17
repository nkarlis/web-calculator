package com.personal.calculator.service;

import com.personal.calculator.model.UserModel;
import com.personal.calculator.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class LoginService {

    private static final Logger log = LoggerFactory.getLogger(LoginService.class);
    private static final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
    private final UserRepository userRepository;

    public LoginService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public void ensureUser(String username, String rawPassword) {
        if (userRepository.existsByUsername(username)) {
            return;
        }
        setPassword(username, rawPassword);
        log.info("Created default user {}", username);
    }

    public void setPassword(String username, String rawPassword) {
        UserModel user = userRepository.findByUsername(username);
        if (user == null) {
            user = new UserModel();
            user.setUsername(username);
        }
        user.setPassword(passwordEncoder.encode(rawPassword));
        userRepository.saveAndFlush(user);
        log.info("Password set for user {}", username);
    }

    public boolean authenticate(String username, String password) {
        UserModel user = userRepository.findByUsername(username);
        return user != null && passwordEncoder.matches(password, user.getPassword());
    }
}
