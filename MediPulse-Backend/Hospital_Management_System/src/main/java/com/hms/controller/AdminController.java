package com.hms.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.hms.dto.AdminResponse;
import com.hms.dto.DashboardResponse;
import com.hms.service.AdminService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final AdminService adminService;

    // ==========================
    // Dashboard
    // ==========================

    @GetMapping("/dashboard")
    public DashboardResponse getDashboard() {

        return adminService.getDashboard();

    }

    // ==========================
    // My Profile
    // ==========================

    @GetMapping("/profile")
    public AdminResponse getMyProfile() {

        return adminService.getMyProfile();

    }

}