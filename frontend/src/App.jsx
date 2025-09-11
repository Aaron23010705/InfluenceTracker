import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Usuarios from './pages/Usuarios';
import CrearUsuario from './pages/CrearUsuario';
import CrearRelacion from './pages/CrearRelacion';
import SimuladorViral from './pages/SimuladorViral';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/usuarios" element={<Usuarios />} />
            <Route path="/crear-usuario" element={<CrearUsuario />} />
            <Route path="/crear-relacion" element={<CrearRelacion />} />
            <Route path="/simulador-viral" element={<SimuladorViral />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
