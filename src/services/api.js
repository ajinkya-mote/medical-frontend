import axios from "axios";

const API = "https://medical-backend-gh2o.onrender.com/api/medicines";

export const getMedicines = () =>
  axios.get(API).then(res => res.data);

export const addMedicine = (med) =>
  axios.post(API, med);

export const updateMedicine = (med) =>
  axios.put(`${API}/${med.id}`, med);

export const deleteMedicine = (id) =>
  axios.delete(`${API}/${id}`);
