import api from "./api";

// Get All Appointments
export const getAllAppointments = async () => {
  const response = await api.get("/appointments");
  return response.data;
};

// Get Appointment By ID
export const getAppointmentById = async (id) => {
  const response = await api.get(`/appointments/${id}`);
  return response.data;
};

// Add Appointment
export const addAppointment = async (appointment) => {
  const response = await api.post("/appointments", appointment);
  return response.data;
};

// Update Appointment
export const updateAppointment = async (id, appointment) => {
  const response = await api.put(`/appointments/${id}`, appointment);
  return response.data;
};

// Cancel Appointment
export const cancelAppointment = async (id) => {
  const response = await api.delete(`/appointments/${id}`);
  return response.data;
};

// Get Appointments By Doctor
export const getAppointmentsByDoctor = async (doctorId) => {
  const response = await api.get(`/appointments/doctor/${doctorId}`);
  return response.data;
};

// Get Appointments By Patient
export const getAppointmentsByPatient = async (patientId) => {
  const response = await api.get(`/appointments/patient/${patientId}`);
  return response.data;
};