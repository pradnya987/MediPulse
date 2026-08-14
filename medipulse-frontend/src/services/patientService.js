import api from "./api";

// Register Patient
export const registerPatient = async (patient) => {
    const response = await api.post("/patients/register", patient);
    return response.data;
};

// Alias (for compatibility)
export const addPatient = registerPatient;

// Get All Patients
export const getAllPatients = async () => {
    const response = await api.get("/patients");
    return response.data;
};

// Get Patient By Id
export const getPatientById = async (id) => {
    const response = await api.get(`/patients/${id}`);
    return response.data;
};

// Update Patient
export const updatePatient = async (id, patient) => {
    const response = await api.put(`/patients/${id}`, patient);
    return response.data;
};

// Delete Patient
export const deletePatient = async (id) => {
    const response = await api.delete(`/patients/${id}`);
    return response.data;
};

// Search Patients
export const searchPatients = async (keyword) => {
    const response = await api.get(`/patients/search?keyword=${keyword}`);
    return response.data;
};

// Get Patients By Doctor
export const getPatientsByDoctor = async (doctorId) => {
    const response = await api.get(`/patients/doctor/${doctorId}`);
    return response.data;
};