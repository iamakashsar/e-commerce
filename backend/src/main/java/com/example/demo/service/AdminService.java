package com.example.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.entity.AdminUser;
import com.example.demo.repository.AdminRepository;

@Service
public class AdminService {

    @Autowired
    private AdminRepository adminRepo;

    public AdminUser validateAdmin(String email, String password) {
    AdminUser admin = adminRepo.findByEmail(email).orElse(null);

    if (admin == null) {
        return null;
    }

    // Plain-text password comparison (no hashing)
    if (!admin.getPassword().trim().equals(password.trim())) {
        return null;
    }

    return admin;
}
}
