import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody, 
  useMediaQuery
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { getViajesByPlaca } from "../../services/viajesService";
import { getAllCars } from "../../services/carsService";
import {  getAllCiudades } from "../../services/ciudadesService";

export default function BuscarViajePorPlaca() {
  const [placa, setPlaca] = useState("");
  const [viajes, setViajes] = useState([]);
  const [cars, setCars] = useState([]);
  const [cities, setCiudades] = useState([]);

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  useEffect(() => {
    const loadInfo = async () => {
      setCars(await getAllCars());
      setCiudades(await  getAllCiudades());
    };
    loadInfo();
  }, []);

  const handleBuscar = async () => {
    if (!placa.trim()) return;

    const data = await getViajesByPlaca(placa.trim());

    // NO FILAS VACIAS
    const clean = data.filter(v => v && v.id);

    setViajes(clean);
  };

  const getPlaca = (carroId) => {
    const car = cars.find(c => c.id === carroId);
    return car ? car.placa : "";
  };

  const getCiudad = (cityId) => {
    const ciudad = cities.find(c => c.id === cityId);
    return ciudad ? ciudad.nombre : "";
  };

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" mb={2} >
        Buscar Viajes por Placa
      </Typography>

      <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
        <TextField
          label="Ingrese la placa"
          value={placa}
          onChange={(e) => setPlaca(e.target.value)}
        />
        <Button variant="contained" onClick={handleBuscar}>
          BUSCAR
        </Button>
      </Box>

      {viajes.length === 0 ? (
        <Typography
        variant="h5"
        fontWeight="bold"
        mb={2}
        fontSize={isSmallScreen ? "1.2rem" : "1.5rem"}>No hay viajes para esta placa.</Typography>
      ) : (
        <Paper sx={{ overflowX: "auto" }}>
          <Table  size={isSmallScreen ? "small" : "medium"}>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontSize: isSmallScreen ? "0.6rem" : "0.9rem" }}>Placa</TableCell>
                <TableCell sx={{ fontSize: isSmallScreen ? "0.6rem" : "0.9rem" }}>Ciudad Origen</TableCell>
                <TableCell sx={{ fontSize: isSmallScreen ? "0.6rem" : "0.9rem" }}>Ciudad Destino</TableCell>
                <TableCell sx={{ fontSize: isSmallScreen ? "0.6rem" : "0.9rem" }}>Tiempo (Horas)</TableCell>
                <TableCell sx={{ fontSize: isSmallScreen ? "0.6rem" : "0.9rem" }}>Fecha</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {viajes.map((v) => (
                <TableRow key={v.id}>
                  <TableCell sx={{ fontSize: isSmallScreen ? "0.6rem" : "0.9rem" }}>{getPlaca(v.carro)}</TableCell>
                  <TableCell sx={{ fontSize: isSmallScreen ? "0.6rem" : "0.9rem" }}>{getCiudad(v.ciudad_origen)}</TableCell>
                  <TableCell sx={{ fontSize: isSmallScreen ? "0.6rem" : "0.9rem" }}>{getCiudad(v.ciudad_destino)}</TableCell>
                  <TableCell sx={{ fontSize: isSmallScreen ? "0.6rem" : "0.9rem" }}>{v.tiempo_horas}</TableCell>
                  <TableCell sx={{ fontSize: isSmallScreen ? "0.6rem" : "0.9rem" }}>{v.fecha}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      )}
    </Box>
  );
}
