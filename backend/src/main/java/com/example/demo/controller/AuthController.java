package com.example.demo.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.dto.LoginRequest;
import com.example.demo.entity.User;
import com.example.demo.service.UserService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    // ================================
    // REGISTER
    // ================================
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {

        if (userService.emailExists(user.getEmail())) {
            return ResponseEntity.badRequest().body("Email already exists");
        }

        User saved = userService.saveUser(user);
        return ResponseEntity.ok(saved);
    }

    // ================================
    // LOGIN
    // ================================
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {

        User foundUser = userService.getByEmail(request.getEmail());

        if (foundUser == null) {
            return ResponseEntity.status(400).body("Email does not exist");
        }

        if (!foundUser.getPassword().equals(request.getPassword())) {
            return ResponseEntity.status(400).body("Incorrect password");
        }

        return ResponseEntity.ok(foundUser);
    }
}
