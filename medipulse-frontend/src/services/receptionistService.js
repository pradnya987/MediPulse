import api from "./api";



export const getAllReceptionists = async () => {

    const response = await api.get(
        "/receptionists"
    );

    return response.data;

};





export const addReceptionist = async (
    receptionist
) => {

    const response = await api.post(
        "/receptionists",
        receptionist
    );

    return response.data;

};




export const createReceptionist = addReceptionist;





export const getReceptionistById = async (
    id
) => {

    const response = await api.get(
        `/receptionists/${id}`
    );

    return response.data;

};





export const updateReceptionist = async (
    id,
    receptionist
) => {

    const response = await api.put(
        `/receptionists/${id}`,
        receptionist
    );

    return response.data;

};





export const deleteReceptionist = async (
    id
) => {

    const response = await api.delete(
        `/receptionists/${id}`
    );

    return response.data;

};