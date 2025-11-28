package com.example.demo.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.entity.AdminUser;
import com.example.demo.service.AdminService;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"})

public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @PostMapping("/login")
    public Map<String, Object> adminLogin(@RequestBody Map<String, String> payload) {

        String email = payload.get("email");
        String password = payload.get("password");

        AdminUser admin = adminService.validateAdmin(email, password);

        Map<String, Object> res = new HashMap<>();

        if (admin == null) {
            res.put("success", false);
            res.put("message", "Invalid admin email or password");
            return res;
        }

        res.put("success", true);
        res.put("id", admin.getId());
        res.put("name", admin.getName());
        res.put("email", admin.getEmail());
        res.put("role", "ADMIN");

        return res;
    }
}
