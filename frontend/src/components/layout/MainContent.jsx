import React from "react";
import { Box } from "@mui/material";

export default function MainContent({ children, isSidebarVisible }) {
  return (
    <Box
      sx={{
        marginLeft: isSidebarVisible ? "240px" : "0px",
        paddingTop: "80px", // por el header fijo
        paddingX: 2,
        paddingBottom: 3,
        minHeight: "100vh",
        backgroundColor: "#f7f8fa",
        boxSizing: "border-box",
        transition: "margin-left 0.3s ease",
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
