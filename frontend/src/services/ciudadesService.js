import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api/ciudades/";

export const getAllCiudades = async () => {
  const token = localStorage.getItem("access");

  const res = await axios.get(API_URL, {
    headers: { Authorization: `Bearer ${token}` }
  });

  return res.data; // [{id, nombre}]
};