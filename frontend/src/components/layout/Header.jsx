import React from "react";
import { AppBar, Toolbar, IconButton, Typography, Tooltip, useTheme, useMediaQuery } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import MenuIcon from "@mui/icons-material/Menu";
import { useNavigate } from "react-router-dom";

export default function Header({ onToggleSidebar }) {
  const navigate = useNavigate();
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    navigate("/");
  };

  return (
    <AppBar position="fixed" elevation={1} sx={{ backgroundColor: "#fff", color: "#000", borderBottom: "1px solid #e5e7eb" }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          {isSmallScreen && (
            <IconButton onClick={onToggleSidebar} color="inherit">
              <MenuIcon />
            </IconButton>
          )}
          <Typography variant="h6" sx={{ fontWeight: "bold", color: "#111" }}>
            Gestión de Datos
          </Typography>
        </div>

        <Tooltip title="Inicio">
          <IconButton color="inherit" onClick={handleLogout}>
            <HomeIcon />
          </IconButton>
        </Tooltip>
      </Toolbar>
    </AppBar>
  );
}
