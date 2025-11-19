import React from "react";
import { Box, Typography, Paper } from "@mui/material";
import LoginForm from "../components/login/LoginForm";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();

  const handleSuccessLogin = () => {
    navigate("/carros");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",

        flexDirection: { xs: "column", md: "row" },
        alignItems: "center",
        justifyContent: { xs: "flex-start", md: "center" },

        background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
        px: { xs: 2, md: 6 },
        py: { xs: 4, md: 0 },
        overflow: "hidden", // 🚫 Nada de scroll horizontal
      }}
    >
      {/* COLUMNA IZQUIERDA - TEXTO */}
      <Box
        sx={{
          flex: 1,
          color: "white",
          textAlign: { xs: "center", md: "left" },

          // 🔥 Ajustado: más ancho permitido para centrar mejor el título
          maxWidth: { xs: "100%", md: 650 },

          px: { xs: 2, md: 4 },
          mb: { xs: 4, md: 0 },

          display: "flex",
          flexDirection: "column",
          alignItems: { xs: "center", md: "flex-start" }, // Centrado REAL en mobile
        }}
      >
        <Typography
          variant="h3"
          fontWeight="bold"
          gutterBottom
          sx={{
            fontSize: { xs: "1.9rem", sm: "2.3rem", md: "3rem" }, // responsive
            lineHeight: 1.2,
            maxWidth: 600,   // 🔥 evita que se abra a lo ancho
          }}
        >
          Prueba Técnica para Projects & Systems
        </Typography>

        <Typography
          variant="body1"
          sx={{
            opacity: 0.95,
            mb: 2,
            fontSize: { xs: "0.95rem", md: "1.1rem" },
            maxWidth: 550,
            textAlign: { xs: "center", md: "left" }, // 🔥 mejor centrado
          }}
        >
          Plataforma diseñada para evaluar habilidades y los conocimientos técnicos en Django,
          Reactjs.
        </Typography>

        <Typography
          variant="body2"
          sx={{
            opacity: 0.85,
            maxWidth: 550,
            textAlign: { xs: "center", md: "left" },
          }}
        >
          Ingrese con sus credenciales para acceder al sistema y realizar
          las operaciones solicitadas dentro de la prueba.
        </Typography>
      </Box>


      {/* COLUMNA DERECHA - LOGIN */}
      <Box
        sx={{
          width: "100%",
          maxWidth: 420,
          mx: "auto",           // CENTRA el formulario
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Paper
          elevation={8}
          sx={{
            padding: 4,
            width: "100%",
            borderRadius: 4,
            backgroundColor: "rgba(255,255,255,0.97)",
            backdropFilter: "blur(6px)",

            animation: "fadeIn 0.6s ease",
            "@keyframes fadeIn": {
              from: { opacity: 0, transform: "translateY(15px)" },
              to: { opacity: 1, transform: "translateY(0)" },
            },
          }}
        >
          <Typography
            variant="h6"
            mb={2}
            sx={{ textAlign: "center", fontWeight: "bold" }}
          >
            Iniciar Sesión
          </Typography>

          <LoginForm onSubmit={handleSuccessLogin} />
        </Paper>
      </Box>
    </Box>
  );
};

export default LoginPage;
