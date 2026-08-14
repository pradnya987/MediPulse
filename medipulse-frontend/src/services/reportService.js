import api from "./api";

export const getReport = async () => {

    const response = await api.get("/admin/reports");

    return response.data;

};