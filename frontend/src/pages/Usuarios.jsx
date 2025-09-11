import React, { useState, useEffect } from 'react';
import { getUsers } from '../services/api';
import './Usuarios.css';

const Usuarios = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUsuarios();
  }, []);

  const fetchUsuarios = async () => {
    try {
      setLoading(true);
      const response = await getUsers();
      setUsuarios(response.data.data);
      setError(null);
    } catch (err) {
      setError('Error al cargar los usuarios');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="usuarios-loading">
        <div className="loading-spinner"></div>
        <p>Cargando usuarios...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="usuarios-error">
        <h3>Error</h3>
        <p>{error}</p>
        <button onClick={fetchUsuarios} className="retry-button">
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <div className="usuarios">
      <div className="usuarios-header">
        <h1>Lista de Usuarios</h1>
        <p>Gestiona todos los usuarios de la red social</p>
        <div className="usuarios-count">
          Total: {usuarios.length} usuarios
        </div>
      </div>

      <div className="usuarios-grid">
        {usuarios.map((usuario) => (
          <div key={usuario._id} className="usuario-card">
            <div className="usuario-header">
              <div className="usuario-avatar">
                {usuario.nombre.charAt(0).toUpperCase()}
              </div>
              <div className="usuario-info">
                <h3>{usuario.nombre}</h3>
                <p className="usuario-email">{usuario.correo}</p>
              </div>
            </div>

            <div className="usuario-details">
              <div className="detail-item">
                <span className="detail-label">Edad:</span>
                <span className="detail-value">{usuario.edad} años</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Seguidores Base:</span>
                <span className="detail-value">{usuario.cantidadSeguidores}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Influencia Total:</span>
                <span className="detail-value influence">{usuario.influencia}</span>
              </div>
            </div>

            <div className="usuario-stats">
              <div className="stat-item">
                <div className="stat-number">{usuario.estadisticas?.totalSiguiendo || 0}</div>
                <div className="stat-label">Siguiendo</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{usuario.estadisticas?.totalSeguidores || 0}</div>
                <div className="stat-label">Seguidores</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{usuario.estadisticas?.ratio || 0}</div>
                <div className="stat-label">Ratio</div>
              </div>
            </div>

            <div className="usuario-connections">
              {usuario.siguiendo && usuario.siguiendo.length > 0 && (
                <div className="connection-section">
                  <h4>Siguiendo:</h4>
                  <div className="connection-list">
                    {usuario.siguiendo.slice(0, 3).map((user) => (
                      <span key={user._id} className="connection-tag">
                        {user.nombre}
                      </span>
                    ))}
                    {usuario.siguiendo.length > 3 && (
                      <span className="connection-more">
                        +{usuario.siguiendo.length - 3} más
                      </span>
                    )}
                  </div>
                </div>
              )}

              {usuario.seguidores && usuario.seguidores.length > 0 && (
                <div className="connection-section">
                  <h4>Seguidores:</h4>
                  <div className="connection-list">
                    {usuario.seguidores.slice(0, 3).map((user) => (
                      <span key={user._id} className="connection-tag">
                        {user.nombre}
                      </span>
                    ))}
                    {usuario.seguidores.length > 3 && (
                      <span className="connection-more">
                        +{usuario.seguidores.length - 3} más
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="usuario-date">
              Creado: {new Date(usuario.createdAt).toLocaleDateString()}
            </div>
          </div>
        ))}
      </div>

      {usuarios.length === 0 && (
        <div className="no-usuarios">
          <h3>No hay usuarios registrados</h3>
          <p>Comienza creando el primer usuario de la red social</p>
        </div>
      )}
    </div>
  );
};

export default Usuarios;
