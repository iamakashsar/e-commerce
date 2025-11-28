package com.example.demo.service;

import org.springframework.stereotype.Service;

import com.example.demo.entity.User;
import com.example.demo.repository.UserRepository;

@Service
public class UserService {

    private final UserRepository repo;

    public UserService(UserRepository repo) {
        this.repo = repo;
    }

    // Check if email already exists (for registration)
    public boolean emailExists(String email) {
        return repo.findByEmail(email).isPresent();
    }

    // Save new user (register)
    public User saveUser(User user) {
        return repo.save(user);
    }

    // Get user by email
    public User getByEmail(String email) {
        return repo.findByEmail(email).orElse(null);
    }

    // Validate login credentials
    public boolean validateUser(String email, String password) {
        User user = getByEmail(email);

        if (user == null) {
            return false;  // email not found
        }

        return user.getPassword().equals(password); // password match
    }
}
