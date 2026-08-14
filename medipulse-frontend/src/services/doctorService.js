import api from "./api";


export const getAllDoctors = async (page = 0, size = 5) => {

    const response = await api.get(
        `/doctors?page=${page}&size=${size}`
    );

    return response.data;
};


export const searchDoctors = async (
    keyword,
    page = 0,
    size = 5
) => {

    const response = await api.get(
        `/doctors/search?keyword=${keyword}&page=${page}&size=${size}`
    );

    return response.data;
};


export const addDoctor = async (doctor) => {

    const response = await api.post(
        "/doctors",
        doctor
    );

    return response.data;
};


export const createDoctor = addDoctor;


export const getDoctorById = async (id) => {

    const response = await api.get(
        `/doctors/${id}`
    );

    return response.data;
};


export const updateDoctor = async (id, doctor) => {

    const response = await api.put(
        `/doctors/${id}`,
        doctor
    );

    return response.data;
};


export const deleteDoctor = async (id) => {

    const response = await api.delete(
        `/doctors/${id}`
    );

    return response.data;
};

// Get All Doctors (For Dropdown)
export const getDoctorsForDropdown = async () => {

    const response = await api.get("/doctors");

    return response.data.content || response.data;
};