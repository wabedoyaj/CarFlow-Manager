import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api/viajes/";

export const getAllViajes = async () => {
  const token = localStorage.getItem("access");

  const response = await axios.get(API_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const createViaje = async (viajeData) => {

  const token = localStorage.getItem("access");
  const response = await axios.post(API_URL, viajeData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const getViajesByPlaca = async (placa) => {
  const token = localStorage.getItem("access");

  const response = await axios.get(`${API_URL}filtro/`, {
    params: { placa },
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};
