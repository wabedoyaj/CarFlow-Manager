import React from "react";
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Collapse,
} from "@mui/material";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import { useLocation, useNavigate } from "react-router-dom";

export default function Sidebar({ open, onClose, isSmallScreen }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [openCarros, setOpenCarros] = React.useState(false);
  const [openViajes, setOpenViajes] = React.useState(false);

  const content = (
    <Box sx={{ width: 240, pt: "80px" }}>
      <List>
        {/* Carros */}
        <ListItemButton onClick={() => setOpenCarros(!openCarros)}>
          <ListItemText primary="Carros" primaryTypographyProps={{ fontWeight: "bold" }} />
          {openCarros ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>
        <Collapse in={openCarros}>
          <List disablePadding>
            <ListItemButton sx={{ pl: 4 }} selected={pathname === "/carros"} onClick={() => navigate("/carros")}>
              <ListItemText primary="Ver Carros" />
            </ListItemButton>
            <ListItemButton sx={{ pl: 4 }} selected={pathname === "/carros/crear"} onClick={() => navigate("/carros/crear")}>
              <ListItemText primary="Registrar Carro" />
            </ListItemButton>
          </List>
        </Collapse>

        {/* Viajes */}
        <ListItemButton onClick={() => setOpenViajes(!openViajes)}>
          <ListItemText primary="Viajes" primaryTypographyProps={{ fontWeight: "bold" }} />
          {openViajes ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>
        <Collapse in={openViajes}>
          <List disablePadding>
            <ListItemButton sx={{ pl: 4 }} selected={pathname === "/viajes"} onClick={() => navigate("/viajes")}>
              <ListItemText primary="Ver Viajes" />
            </ListItemButton>
            <ListItemButton sx={{ pl: 4 }} selected={pathname === "/viajes/crear"} onClick={() => navigate("/viajes/crear")}>
              <ListItemText primary="Registrar Viaje" />
            </ListItemButton>
            <ListItemButton sx={{ pl: 4 }} selected={pathname === "/viajes/buscar"} onClick={() => navigate("/viajes/buscar")}>
              <ListItemText primary="Buscar por Placa" />
            </ListItemButton>
          </List>
        </Collapse>
      </List>
    </Box>
  );

  return isSmallScreen ? (
    <Drawer anchor="left" open={open} onClose={onClose}>
      {content}
    </Drawer>
  ) : (
    <Box
      sx={{
        width: 240,
        backgroundColor: "#fff",
        height: "100vh",
        pt: "80px",
        borderRight: "1px solid #e5e7eb",
        position: "fixed",
        left: 0,
        top: 0,
        boxSizing: "border-box",
      }}
    >
      {content}
    </Box>
  );
}
