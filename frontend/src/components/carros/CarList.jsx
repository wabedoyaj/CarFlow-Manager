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
  TextField
} from "@mui/material";

import { getAllCars } from "../../services/carsService";

export default function CarList() {
  const [cars, setCars] = useState([]);
  const [searchPlaca, setSearchPlaca] = useState("");

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const data = await getAllCars();

        const filtered = searchPlaca.trim()
          ? data.filter((c) =>
              c.placa.toLowerCase().includes(searchPlaca.toLowerCase())
            )
          : data;

        setCars(filtered);
      } catch (error) {
        console.error("Error cargando carros:", error);
      }
    };

    const delay = setTimeout(fetchCars, 300);

    return () => clearTimeout(delay);
  }, [searchPlaca]);


  return (
    <Box sx={{ p: 2 }}>
      <Box
        sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}
      >
        <Typography variant="h6" fontWeight="bold">
          Listado de Carros
        </Typography>
        
      </Box>

      {cars.length === 0 ? (
        <Typography>No hay carros registrados.</Typography>
      ) : (
        <Paper>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Placa</TableCell>
                <TableCell>Color</TableCell>
                <TableCell>Fecha Ingreso</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {cars.map((car) => (
                <TableRow key={car.id}>
                  <TableCell>{car.id}</TableCell>
                  <TableCell>{car.placa}</TableCell>
                  <TableCell>{car.color}</TableCell>
                  <TableCell>{car.fecha_ingreso}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      )}
    </Box>
  );
}
