import api from "./api";

// ============================
// Get All Pharmacists
// ============================
export const getAllPharmacists = async () => {

    const response = await api.get("/pharmacists");

    return response.data;
};

// ============================
// Get Pharmacist By ID
// ============================
export const getPharmacistById = async (id) => {

    const response = await api.get(`/pharmacists/${id}`);

    return response.data;
};

// ============================
// Create Pharmacist
// ============================
export const createPharmacist = async (pharmacist) => {

    const response = await api.post(
        "/pharmacists",
        pharmacist
    );

    return response.data;
};

// ============================
// Update Pharmacist
// ============================
export const updatePharmacist = async (id, pharmacist) => {

    const response = await api.put(
        `/pharmacists/${id}`,
        pharmacist
    );

    return response.data;
};

// ============================
// Delete Pharmacist
// ============================
export const deletePharmacist = async (id) => {

    const response = await api.delete(
        `/pharmacists/${id}`
    );

    return response.data;
};

// ============================
// Pharmacist Profile
// ============================

// Get Logged-in Pharmacist Profile
export const getPharmacistProfile = async (id) => {

    const response = await api.get(`/pharmacists/${id}`);

    return response.data;
};

// Update Logged-in Pharmacist Profile
export const updatePharmacistProfile = async (id, pharmacist) => {

    const response = await api.put(
        `/pharmacists/${id}`,
        pharmacist
    );

    return response.data;
};