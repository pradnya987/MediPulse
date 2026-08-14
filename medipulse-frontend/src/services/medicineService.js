import api from "./api";

export const getAllMedicines = async () => {

  const response = await api.get("/medicines");

  return response.data;
};

export const searchMedicines = async (keyword) => {

  const response = await api.get(
    `/medicines/search?keyword=${keyword}`
  );

  return response.data;
};

export const addMedicine = async (medicine) => {

  const response = await api.post(
    "/medicines",
    medicine
  );

  return response.data;
};

export const createMedicine = addMedicine;

export const getMedicineById = async (id) => {

  const response = await api.get(
    `/medicines/${id}`
  );

  return response.data;
};

export const updateMedicine = async (id, medicine) => {

  const response = await api.put(
    `/medicines/${id}`,
    medicine
  );

  return response.data;
};

export const deleteMedicine = async (id) => {

  const response = await api.delete(
    `/medicines/${id}`
  );

  return response.data;
};

export const getMedicinesByCategory = async (category) => {

  const response = await api.get(
    `/medicines/category/${category}`
  );

  return response.data;
};

export const getMedicinesByStatus = async (status) => {

  const response = await api.get(
    `/medicines/status/${status}`
  );

  return response.data;
};

export const getLowStockMedicines = async () => {

  const response = await api.get(
    "/medicines/low-stock"
  );

  return response.data;
};