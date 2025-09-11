import React, { useState, useEffect } from 'react';
import { getAvailableUsers, simularViral } from '../services/api';
import './SimuladorViral.css';

const SimuladorViral = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);
  const [loading, setLoading] = useState(true);
  const [simulando, setSimulando] = useState(false);
  const [error, setError] = useState(null);
  const [resultadoSimulacion, setResultadoSimulacion] = useState(null);

  useEffect(() => {
    fetchUsuarios();
  }, []);

  const fetchUsuarios = async () => {
    try {
      setLoading(true);
      // No pasamos excludeId porque queremos todos los usuarios para el simulador
      const response = await getAvailableUsers(null);
      setUsuarios(response.data.data);
      setError(null);
    } catch (err) {
      setError('Error al cargar los usuarios');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUsuarioSelect = (usuario) => {
    setUsuarioSeleccionado(usuario);
    setError(null);
    setResultadoSimulacion(null);
  };

  const handleSimularViral = async () => {
    if (!usuarioSeleccionado) {
      setError('Debes seleccionar un usuario para simular');
      return;
    }

    try {
      setSimulando(true);
      setError(null);
      
      const response = await simularViral(usuarioSeleccionado._id);
      setResultadoSimulacion(response.data.data);
      
      // Actualizar la lista de usuarios después de la simulación
      setTimeout(() => {
        fetchUsuarios();
      }, 1000);

    } catch (err) {
      setError(err.response?.data?.message || 'Error al simular el efecto viral');
      console.error('Error:', err);
    } finally {
      setSimulando(false);
    }
  };

  const resetSimulacion = () => {
    setUsuarioSeleccionado(null);
    setResultadoSimulacion(null);
    setError(null);
  };

  if (loading) {
    return (
      <div className="simulador-loading">
        <div className="loading-spinner"></div>
        <p>Cargando usuarios...</p>
      </div>
    );
  }

  return (
    <div className="simulador-viral">
      <div className="simulador-header">
        <h1>🚀 Simulador Viral</h1>
        <p>Simula el efecto viral: haz que un usuario sea seguido por todos los demás</p>
      </div>

      <div className="simulador-container">
        <div className="usuario-selection">
          <div className="selection-header">
            <h3>Seleccionar Usuario para Simular</h3>
            <p>Elige el usuario que se volverá "viral"</p>
          </div>
          
          <div className="usuarios-grid">
            {usuarios.map((usuario) => (
              <div
                key={usuario._id}
                className={`usuario-card ${usuarioSeleccionado?._id === usuario._id ? 'selected' : ''}`}
                onClick={() => handleUsuarioSelect(usuario)}
              >
                <div className="usuario-avatar">
                  {usuario.nombre.charAt(0).toUpperCase()}
                </div>
                <div className="usuario-info">
                  <h4>{usuario.nombre}</h4>
                  <p className="usuario-email">{usuario.correo}</p>
                  <div className="usuario-metrics">
                    <div className="metric">
                      <span className="metric-label">Edad:</span>
                      <span className="metric-value">{usuario.edad}</span>
                    </div>
                    <div className="metric">
                      <span className="metric-label">Seguidores:</span>
                      <span className="metric-value">{usuario.cantidadSeguidores}</span>
                    </div>
                    <div className="metric">
                      <span className="metric-label">Influencia:</span>
                      <span className="metric-value influence">{usuario.influencia}</span>
                    </div>
                  </div>
                </div>
                {usuarioSeleccionado?._id === usuario._id && (
                  <div className="selected-indicator">
                    <span>✓ Seleccionado</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="simulacion-panel">
          <div className="panel-header">
            <h3>Panel de Simulación</h3>
            <p>Configura y ejecuta la simulación viral</p>
          </div>

          {usuarioSeleccionado && (
            <div className="usuario-preview">
              <h4>Usuario Seleccionado:</h4>
              <div className="preview-card">
                <div className="preview-avatar">
                  {usuarioSeleccionado.nombre.charAt(0).toUpperCase()}
                </div>
                <div className="preview-info">
                  <h5>{usuarioSeleccionado.nombre}</h5>
                  <p>{usuarioSeleccionado.correo}</p>
                  <div className="preview-stats">
                    <span>Influencia actual: <strong>{usuarioSeleccionado.influencia}</strong></span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="simulacion-info">
            <h4>¿Qué hace la simulación?</h4>
            <div className="info-cards">
              <div className="info-card">
                <div className="info-icon">📈</div>
                <div className="info-content">
                  <h5>Efecto Viral</h5>
                  <p>Todos los usuarios que no siguen al seleccionado comenzarán a seguirlo</p>
                </div>
              </div>
              <div className="info-card">
                <div className="info-icon">🎯</div>
                <div className="info-content">
                  <h5>Conexión Unilateral</h5>
                  <p>Los nuevos seguidores seguirán al usuario, pero él no los seguirá de vuelta</p>
                </div>
              </div>
              <div className="info-card">
                <div className="info-icon">⚡</div>
                <div className="info-content">
                  <h5>Influencia Instantánea</h5>
                  <p>El usuario ganará influencia inmediatamente, simulando un contenido viral</p>
                </div>
              </div>
            </div>
          </div>

          {error && (
            <div className="error-message">
              <span className="error-icon">⚠️</span>
              {error}
            </div>
          )}

          {resultadoSimulacion && (
            <div className="resultado-simulacion">
              <div className="resultado-header">
                <span className="resultado-icon">🎉</span>
                <h4>¡Simulación Exitosa!</h4>
              </div>
              <div className="resultado-stats">
                <div className="stat-item">
                  <div className="stat-number">{resultadoSimulacion.nuevosSeguidores}</div>
                  <div className="stat-label">Nuevos Seguidores</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">{resultadoSimulacion.influenciaAntes}</div>
                  <div className="stat-label">Influencia Antes</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">{resultadoSimulacion.influenciaDespues}</div>
                  <div className="stat-label">Influencia Después</div>
                </div>
                <div className="stat-item highlight">
                  <div className="stat-number">+{resultadoSimulacion.incremento}</div>
                  <div className="stat-label">Incremento</div>
                </div>
              </div>
              <p className="resultado-message">
                <strong>{resultadoSimulacion.nombre}</strong> se volvió viral y ganó {resultadoSimulacion.nuevosSeguidores} nuevos seguidores!
              </p>
            </div>
          )}

          <div className="simulacion-actions">
            <button
              onClick={resetSimulacion}
              className="btn btn-secondary"
              disabled={simulando}
            >
              Limpiar Selección
            </button>
            <button
              onClick={handleSimularViral}
              disabled={!usuarioSeleccionado || simulando}
              className="btn btn-primary"
            >
              {simulando ? (
                <>
                  <div className="btn-spinner"></div>
                  Simulando...
                </>
              ) : (
                <>
                  🚀 Simular Viral
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SimuladorViral;
