import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <h2>InfluenceTracker</h2>
        </div>
        <ul className="navbar-menu">
          <li className="navbar-item">
            <Link 
              to="/" 
              className={`navbar-link ${isActive('/') ? 'active' : ''}`}
            >
              Dashboard
            </Link>
          </li>
          <li className="navbar-item">
            <Link 
              to="/usuarios" 
              className={`navbar-link ${isActive('/usuarios') ? 'active' : ''}`}
            >
              Usuarios
            </Link>
          </li>
          <li className="navbar-item">
            <Link 
              to="/crear-usuario" 
              className={`navbar-link ${isActive('/crear-usuario') ? 'active' : ''}`}
            >
              Crear Usuario
            </Link>
          </li>
          <li className="navbar-item">
            <Link 
              to="/crear-relacion" 
              className={`navbar-link ${isActive('/crear-relacion') ? 'active' : ''}`}
            >
              Crear Relación
            </Link>
          </li>
          <li className="navbar-item">
            <Link 
              to="/simulador-viral" 
              className={`navbar-link ${isActive('/simulador-viral') ? 'active' : ''}`}
            >
              Simulador Viral
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
