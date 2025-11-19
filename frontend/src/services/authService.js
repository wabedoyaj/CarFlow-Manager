// src/services/authService.js

import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api/token/";

export const loginUser = async (username, password) => {
  try {
    const response = await axios.post(API_URL, {
      username,
      password,
    });

    // Guardamos los tokens
    localStorage.setItem("access", response.data.access);
    localStorage.setItem("refresh", response.data.refresh);

    return { success: true };
  } catch (error) {
    if (error.response?.status === 401) {
      return { success: false, message: "Usuario o contraseña incorrectos." };
    }

    return { success: false, message: "Error al conectar con el servidor." };
  }
};
