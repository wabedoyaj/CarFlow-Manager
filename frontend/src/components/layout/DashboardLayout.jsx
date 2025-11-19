import React, { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import MainContent from "./MainContent";
import { Outlet } from "react-router-dom";
import { useMediaQuery, useTheme } from "@mui/material";

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <>
      <Header onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} isSmallScreen={isSmallScreen} />
      <MainContent isSidebarVisible={!isSmallScreen || sidebarOpen}>
        <Outlet />
      </MainContent>
    </>
  );
}
