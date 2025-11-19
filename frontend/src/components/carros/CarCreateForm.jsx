import React, { useState } from "react";
import {
  Paper,
  Typography,
  TextField,
  Button,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import { createCar } from "../../services/carsService";

export default function CarCreateForm() {
  const [formData, setFormData] = useState({
    placa: "",
    color: "",
    fecha_ingreso: null,
  });

  const isFormValid =
    formData.placa.trim() !== "" &&
    formData.color.trim() !== "" &&
    formData.fecha_ingreso !== null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createCar({
        ...formData,
        fecha_ingreso: dayjs(formData.fecha_ingreso).format("YYYY-MM-DD"),
      });

      alert("Carro creado correctamente");

      setFormData({
        placa: "",
        color: "",
        fecha_ingreso: null,
      });
    } catch (error) {
      console.error("Error creando carro:", error);
      alert("No se pudo crear el carro");
    }
  };

  return (
    <Paper sx={{ p: 4, maxWidth: 500, mx: "auto" }} elevation={3}>
      <Typography variant="h5" fontWeight="bold" align="center" mb={2}>
        Registrar Carro
      </Typography>

      <form onSubmit={handleSubmit}>
        <TextField
          label="Placa"
          name="placa"
          value={formData.placa}
          onChange={(e) =>
            setFormData({ ...formData, placa: e.target.value })
          }
          fullWidth
          margin="normal"
        />

        <TextField
          label="Color"
          name="color"
          value={formData.color}
          onChange={(e) =>
            setFormData({ ...formData, color: e.target.value })
          }
          fullWidth
          margin="normal"
        />

        <DatePicker
          label="Fecha de Ingreso"
          value={formData.fecha_ingreso}
          onChange={(value) =>
            setFormData({ ...formData, fecha_ingreso: value })
          }
          sx={{ width: "100%", mt: 2 }}
        />

        <Button
          type="submit"
          variant="contained"
          fullWidth
          sx={{ mt: 3 }}
          disabled={!isFormValid}
        >
          Guardar
        </Button>
      </form>
    </Paper>
  );
}
