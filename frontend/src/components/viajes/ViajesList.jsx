import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  useMediaQuery
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { getAllViajes } from "../../services/viajesService";
import { getAllCars } from "../../services/carsService";
import { getAllCiudades } from "../../services/ciudadesService";

export default function ViajesList() {
  const [viajes, setViajes] = useState([]);
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [viajesData, carsData, citiesData] = await Promise.all([
          getAllViajes(),
          getAllCars(),
          getAllCiudades(),
        ]);

        const carsMap = Object.fromEntries(
          carsData.map((c) => [c.id, c.placa])
        );

        const citiesMap = Object.fromEntries(
          citiesData.map((c) => [c.id, c.nombre])
        );

        const viajesEnriquecidos = viajesData.map((v) => ({
          ...v,
          placa_carro: carsMap[v.carro] || "N/A",
          ciudad_origen_nombre: citiesMap[v.ciudad_origen] || "N/A",
          ciudad_destino_nombre: citiesMap[v.ciudad_destino] || "N/A",
        }));

        setViajes(viajesEnriquecidos);
      } catch (error) {
        console.error("Error cargando viajes:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <Box sx={{ p: 2 }}>
      <Typography
        variant="h5"
        fontWeight="bold"
        mb={2}
        fontSize={isSmallScreen ? "1.2rem" : "1.5rem"}
      >
        Listado de Viajes
      </Typography>

      <Paper sx={{ overflowX: "auto" }}>
        <Table size={isSmallScreen ? "small" : "medium"}>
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
                
                <TableCell sx={{ fontSize: isSmallScreen ? "0.6rem" : "0.9rem" }}>{v.placa_carro}</TableCell>
                <TableCell sx={{ fontSize: isSmallScreen ? "0.6rem" : "0.9rem" }}>{v.ciudad_origen_nombre}</TableCell>
                <TableCell sx={{ fontSize: isSmallScreen ? "0.6rem" : "0.9rem" }}>{v.ciudad_destino_nombre}</TableCell>
                <TableCell sx={{ fontSize: isSmallScreen ? "0.6rem" : "0.9rem" }}>{v.tiempo_horas}</TableCell>
                <TableCell sx={{ fontSize: isSmallScreen ? "0.39rem" : "0.9rem" }}>{v.fecha}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
}
