package com.hms.service;

import com.hms.dto.AdminResponse;
import com.hms.dto.DashboardResponse;

public interface AdminService {

    // ==========================
    // Dashboard
    // ==========================

    DashboardResponse getDashboard();

    // ==========================
    // Admin Profile
    // ==========================

    AdminResponse getMyProfile();

}