import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUser } from '../services/api';
import './CrearUsuario.css';

const CrearUsuario = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nombre: '',
    edad: '',
    cantidadSeguidores: '',
    correo: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    if (!formData.nombre.trim()) {
      setError('El nombre es obligatorio');
      return false;
    }
    if (!formData.edad || formData.edad < 13 || formData.edad > 120) {
      setError('La edad debe estar entre 13 y 120 años');
      return false;
    }
    if (!formData.cantidadSeguidores || formData.cantidadSeguidores < 0) {
      setError('La cantidad de seguidores debe ser mayor o igual a 0');
      return false;
    }
    if (!formData.correo.trim()) {
      setError('El correo es obligatorio');
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(formData.correo)) {
      setError('El correo no tiene un formato válido');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      const response = await createUser(formData);
      setSuccess(true);
      setFormData({
        nombre: '',
        edad: '',
        cantidadSeguidores: '',
        correo: ''
      });
      
      // Redirigir después de 2 segundos
      setTimeout(() => {
        navigate('/usuarios');
      }, 2000);

    } catch (err) {
      setError(err.response?.data?.message || 'Error al crear el usuario');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      nombre: '',
      edad: '',
      cantidadSeguidores: '',
      correo: ''
    });
    setError(null);
    setSuccess(false);
  };

  return (
    <div className="crear-usuario">
      <div className="crear-usuario-header">
        <h1>Crear Nuevo Usuario</h1>
        <p>Agrega un nuevo usuario a la red social</p>
      </div>

      <div className="crear-usuario-container">
        <form onSubmit={handleSubmit} className="usuario-form">
          <div className="form-group">
            <label htmlFor="nombre">Nombre Completo *</label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              placeholder="Ingresa el nombre completo"
              className="form-input"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="edad">Edad *</label>
            <input
              type="number"
              id="edad"
              name="edad"
              value={formData.edad}
              onChange={handleChange}
              placeholder="Ingresa la edad (13-120)"
              min="13"
              max="120"
              className="form-input"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="cantidadSeguidores">Cantidad de Seguidores *</label>
            <input
              type="number"
              id="cantidadSeguidores"
              name="cantidadSeguidores"
              value={formData.cantidadSeguidores}
              onChange={handleChange}
              placeholder="Ingresa la cantidad de seguidores"
              min="0"
              className="form-input"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="correo">Correo Electrónico *</label>
            <input
              type="email"
              id="correo"
              name="correo"
              value={formData.correo}
              onChange={handleChange}
              placeholder="Ingresa el correo electrónico"
              className="form-input"
              disabled={loading}
            />
          </div>

          {error && (
            <div className="error-message">
              <span className="error-icon">⚠️</span>
              {error}
            </div>
          )}

          {success && (
            <div className="success-message">
              <span className="success-icon">✅</span>
              Usuario creado exitosamente. Redirigiendo...
            </div>
          )}

          <div className="form-actions">
            <button
              type="button"
              onClick={handleReset}
              className="btn btn-secondary"
              disabled={loading}
            >
              Limpiar
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? (
                <>
                  <div className="btn-spinner"></div>
                  Creando...
                </>
              ) : (
                'Crear Usuario'
              )}
            </button>
          </div>
        </form>

        <div className="form-info">
          <h3>Información del Usuario</h3>
          <div className="info-cards">
            <div className="info-card">
              <div className="info-icon">👤</div>
              <div className="info-content">
                <h4>Perfil Público</h4>
                <p>El usuario será visible en la red social y podrá establecer conexiones con otros usuarios.</p>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon">📊</div>
              <div className="info-content">
                <h4>Métricas de Influencia</h4>
                <p>Su influencia se calculará automáticamente basada en seguidores y conexiones.</p>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon">🔗</div>
              <div className="info-content">
                <h4>Conexiones</h4>
                <p>Podrá crear relaciones de amistad o seguir a otros usuarios unilateralmente.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CrearUsuario;
