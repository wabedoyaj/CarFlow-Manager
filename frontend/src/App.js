import {BrowserRouter, Routes, Route} from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import ViajesList from './components/viajes/ViajesList';

import DashboardLayout from './components/layout/DashboardLayout';
import CarList from './components/carros/CarList';
import CarCreateForm from './components/carros/CarCreateForm';
import ViajeCreateForm from './components/viajes/ViajeCreateForm';
import ViajesSearch from './components/viajes/ViajesSearch';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';


function App() {


  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <BrowserRouter>
        
        <Routes>
          {/* LOGIN */}
          <Route path="/" element={<LoginPage />} />

          {/* DASHBOARD CON LAYOUT */}
          <Route  element={<DashboardLayout />}>         

            {/* CARROS */}
            <Route path="carros" element={<CarList />} />
            <Route path="carros/crear" element={<CarCreateForm />} />

            {/* VIAJES */}
            <Route path="viajes" element={<ViajesList />} />
            <Route path="viajes/crear" element={<ViajeCreateForm />} />
            <Route path="viajes/buscar" element={<ViajesSearch />} />

            

          </Route>
          

        </Routes>
      </BrowserRouter>
    </LocalizationProvider>
  );
}
  

export default App;
