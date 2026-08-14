import api from "./api";

// Create Prescription
export const createPrescription = async (data) => {
    const response = await api.post("/prescriptions", data);
    return response.data;
};

// Get All Prescriptions
export const getAllPrescriptions = async () => {
    const response = await api.get("/prescriptions");
    return response.data;
};

// Get Prescription By Id
export const getPrescriptionById = async (id) => {
    const response = await api.get(`/prescriptions/${id}`);
    return response.data;
};

// Get Prescription By Appointment Id (Single)
export const getPrescriptionByAppointmentId = async (appointmentId) => {
    const response = await api.get(
        `/prescriptions/appointment/${appointmentId}/single`
    );
    return response.data;
};

// Get Prescriptions By Doctor
export const getPrescriptionsByDoctor = async (doctorId) => {
    const response = await api.get(`/prescriptions/doctor/${doctorId}`);
    return response.data;
};

// Get Prescriptions By Patient
export const getPrescriptionsByPatient = async (patientId) => {
    const response = await api.get(`/prescriptions/patient/${patientId}`);
    return response.data;
};

// Get Prescriptions By Appointment
export const getPrescriptionsByAppointment = async (appointmentId) => {
    const response = await api.get(
        `/prescriptions/appointment/${appointmentId}`
    );
    return response.data;
};

// Delete Prescription
export const deletePrescription = async (id) => {
    const response = await api.delete(`/prescriptions/${id}`);
    return response.data;
};