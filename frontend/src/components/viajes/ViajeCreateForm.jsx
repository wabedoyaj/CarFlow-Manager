import React, { useEffect, useState } from "react";
import {
  Paper,
  Typography,
  TextField,
  Button,
  Autocomplete,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import { getAllCars } from "../../services/carsService";
import { getAllCiudades } from "../../services/ciudadesService";
import { createViaje } from "../../services/viajesService";
import dayjs from "dayjs";

export default function ViajeCreateForm() {
  const [cars, setCars] = useState([]);
  const [cities, setCities] = useState([]);

  const [formData, setFormData] = useState({
    carro: null,
    ciudad_origen: null,
    ciudad_destino: null,
    tiempo_horas: "",
    fecha: null,
  });

  const isFormValid =
    formData.carro &&
    formData.ciudad_origen &&
    formData.ciudad_destino &&
    formData.tiempo_horas.trim() !== "" &&
    formData.fecha !== null;

  useEffect(() => {
    const loadData = async () => {
      const carsData = await getAllCars();
      const citiesData = await getAllCiudades();
      setCars(carsData);
      setCities(citiesData);
    };
    loadData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createViaje({
        carro: formData.carro.id,
        ciudad_origen: formData.ciudad_origen.id,
        ciudad_destino: formData.ciudad_destino.id,
        tiempo_horas: Number(formData.tiempo_horas),
        fecha: dayjs(formData.fecha).format("YYYY-MM-DD"),
      });

      alert("Viaje registrado con éxito");

      setFormData({
        carro: null,
        ciudad_origen: null,
        ciudad_destino: null,
        tiempo_horas: "",
        fecha: null,
      });
    } catch (error) {
      console.error("Error creando viaje:", error);
      alert("No se pudo registrar el viaje");
    }
  };

  return (
    <Paper sx={{ p: 4, maxWidth: 600, mx: "auto" }} elevation={3}>
      <Typography variant="h5" fontWeight="bold" align="center" mb={2}>
        Registrar Viaje
      </Typography>

      <form onSubmit={handleSubmit}>
        <Autocomplete
          options={cars}
          getOptionLabel={(c) => c.placa}
          value={formData.carro}
          onChange={(e, value) => setFormData({ ...formData, carro: value })}
          renderInput={(params) => (
            <TextField {...params} label="Carro" margin="normal" />
          )}
        />

        <Autocomplete
          options={cities}
          getOptionLabel={(c) => c.nombre}
          value={formData.ciudad_origen}
          onChange={(e, value) =>
            setFormData({
              ...formData,
              ciudad_origen: value,
              ciudad_destino:
                formData.ciudad_destino?.id === value?.id
                  ? null
                  : formData.ciudad_destino,
            })
          }
          renderInput={(params) => (
            <TextField {...params} label="Ciudad Origen" margin="normal" />
          )}
        />

        <Autocomplete
          options={cities.filter((c) => c.id !== formData.ciudad_origen?.id)}
          getOptionLabel={(c) => c.nombre}
          value={formData.ciudad_destino}
          onChange={(e, value) =>
            setFormData({ ...formData, ciudad_destino: value })
          }
          renderInput={(params) => (
            <TextField {...params} label="Ciudad Destino" margin="normal" />
          )}
        />

        <TextField
          label="Tiempo (Horas)"
          type="number"
          fullWidth
          inputProps={{ step: "0.1", min: 1 }}
          value={formData.tiempo_horas}
          onChange={(e) =>
            setFormData({ ...formData, tiempo_horas: e.target.value })
          }
        />

        <DatePicker
          label="Fecha del Viaje"
          value={formData.fecha}
          onChange={(value) => setFormData({ ...formData, fecha: value })}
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
