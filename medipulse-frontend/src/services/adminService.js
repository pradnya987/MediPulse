import api from "./api";

// ================= Dashboard =================

export const getDashboard = async () => {

    const response = await api.get("/admin/dashboard");

    return response.data;

};

// ================= Admin Profile =================

export const getAdminProfile = async () => {

    const response = await api.get("/admin/profile");

    return response.data;

};