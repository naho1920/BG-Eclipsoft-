import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Usuarios from './pages/Usuarios';
import Plantillas from './pages/Plantillas';
import EditorPlantilla from './pages/EditorPlantilla';
import Compania from './pages/Compania';
import Areas from './pages/Areas';
import Procesos from './pages/Procesos';
import CrearProceso from './pages/CrearProceso';
import NuevaSolicitud from './pages/NuevaSolicitud';
import Seguimiento from './pages/Seguimiento';
import NuevoUsuario from './pages/NuevoUsuario';
import { ErrorBoundary } from './components/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Navigate to="/login" replace />} />

          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="usuarios" element={<Usuarios />} />
            <Route path="plantillas" element={<Plantillas />} />
            <Route path="compania" element={<Compania />} />
            <Route path="areas" element={<Areas />} />
            <Route path="procesos" element={<Procesos />} />
            <Route path="seguimiento" element={<Seguimiento />} />
          </Route>

          {/* Editor outside the MainLayout so it gets full screen */}
          <Route path="/plantillas/editor" element={<EditorPlantilla />} />
          <Route path="/procesos/crear" element={<CrearProceso />} />
          <Route path="/solicitudes/nueva" element={<NuevaSolicitud />} />
          <Route path="/usuarios/nuevo" element={<NuevoUsuario />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
