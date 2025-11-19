import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api/carros/";

export const getAllCars = async () => {
  const token = localStorage.getItem("access");

  const response = await axios.get(API_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const createCar = async (carData) => {
  const token = localStorage.getItem("access");

  const response = await axios.post(API_URL, carData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

