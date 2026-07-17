package com.personal.calculator.repository;

import com.personal.calculator.model.UserModel;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<UserModel, Long> {
    UserModel findByUsername(String username);

    boolean existsByUsername(String username);
}
