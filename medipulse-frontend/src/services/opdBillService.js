import axios from "axios";

const API = "http://localhost:8080/api/opd-bills";

const getToken = () => localStorage.getItem("token");

const authHeader = () => ({
    headers: {
        Authorization: `Bearer ${getToken()}`
    }
});

// =============================
// Create OPD Bill
// =============================
export const createOpdBill = async (bill) => {

    const response = await axios.post(
        API,
        bill,
        authHeader()
    );

    return response.data;
};


// =============================
// Verify Razorpay Payment
// =============================
export const verifyOpdBillPayment = async (
    opdBillId,
    paymentId,
    signature
) => {

    const response = await axios.post(
        `${API}/${opdBillId}/verify-payment`,
        null,
        {
            ...authHeader(),
            params: {
                paymentId,
                signature
            }
        }
    );

    return response.data;
};

// =============================
// Get All OPD Bills
// =============================
export const getAllOpdBills = async () => {

    const response = await axios.get(
        API,
        authHeader()
    );

    return response.data;
};

// =============================
// Get OPD Bill By Id
// =============================
export const getOpdBillById = async (id) => {

    const response = await axios.get(
        `${API}/${id}`,
        authHeader()
    );

    return response.data;
};

// =============================
// Delete OPD Bill
// =============================
export const deleteOpdBill = async (id) => {

    const response = await axios.delete(
        `${API}/${id}`,
        authHeader()
    );

    return response.data;
};


