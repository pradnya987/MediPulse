import axios from "axios";

const API_URL = "http://localhost:8080/api/medicine-bills";

export const generateMedicineBill = async (prescriptionId) => {

    const response = await axios.post(
        `${API_URL}/generate/${prescriptionId}`
    );

    return response.data;
};

export const getMedicineBillById = async (billId) => {

    const response = await axios.get(
        `${API_URL}/${billId}`
    );

    return response.data;
};