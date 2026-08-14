import axios from "axios";

const API = "http://localhost:8080/api/bills";

const getToken = () => localStorage.getItem("token");

const authHeader = () => ({
    headers: {
        Authorization: `Bearer ${getToken()}`
    }
});

// =========================
// Create Bill
// =========================
export const createBill = async (bill) => {

    const response = await axios.post(
        API,
        bill,
        authHeader()
    );

    return response.data;
};

// =========================
// Get All Bills
// =========================
export const getAllBills = async () => {

    const response = await axios.get(
        API,
        authHeader()
    );

    return response.data;
};

// =========================
// Get Bill By Id
// =========================
export const getBillById = async (id) => {

    const response = await axios.get(
        `${API}/${id}`,
        authHeader()
    );

    return response.data;
};

// =========================
// Get Bills By Patient
// =========================
export const getBillsByPatient = async (patientId) => {

    const response = await axios.get(
        `${API}/patient/${patientId}`,
        authHeader()
    );

    return response.data;
};

// =========================
// Delete Bill
// =========================
export const deleteBill = async (id) => {

    const response = await axios.delete(
        `${API}/${id}`,
        authHeader()
    );

    return response.data;
};


export const billExists = async (appointmentId) => {

    const response = await axios.get(
        `${API}/exists/${appointmentId}`,
        authHeader()
    );

    return response.data;

};


// =========================
// Verify Razorpay Payment
// =========================
export const verifyRazorpayPayment = async (
    billId,
    paymentData
) => {

    const response = await axios.post(
        `${API}/${billId}/verify-payment`,
        paymentData,
        authHeader()
    );

    return response.data;
};