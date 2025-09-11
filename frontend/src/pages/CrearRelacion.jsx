import React, { useState, useEffect } from 'react';
import { getAvailableUsers, createRelation } from '../services/api';
import './CrearRelacion.css';

const CrearRelacion = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [usuario1, setUsuario1] = useState(null);
  const [usuario2, setUsuario2] = useState(null);
  const [tipoRelacion, setTipoRelacion] = useState('UNILATERAL');
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    fetchUsuarios();
  }, []);

  const fetchUsuarios = async () => {
    try {
      setLoading(true);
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

  const handleUsuario1Select = (usuario) => {
    setUsuario1(usuario);
    setUsuario2(null); // Reset usuario2 when usuario1 changes
    setError(null);
    setSuccess(null);
  };

  const handleUsuario2Select = (usuario) => {
    setUsuario2(usuario);
    setError(null);
    setSuccess(null);
  };

  const handleTipoRelacionChange = (tipo) => {
    setTipoRelacion(tipo);
    setError(null);
    setSuccess(null);
  };

  const handleCreateRelation = async () => {
    if (!usuario1 || !usuario2) {
      setError('Debes seleccionar ambos usuarios');
      return;
    }

    if (usuario1._id === usuario2._id) {
      setError('No puedes crear una relación entre el mismo usuario');
      return;
    }

    try {
      setCreating(true);
      setError(null);
      
      const response = await createRelation({
        usuario1Id: usuario1._id,
        usuario2Id: usuario2._id,
        tipoRelacion
      });

      setSuccess(response.data.message);
      
      // Reset form after successful creation
      setTimeout(() => {
        setUsuario1(null);
        setUsuario2(null);
        setTipoRelacion('UNILATERAL');
        setSuccess(null);
        fetchUsuarios(); // Refresh users to update their connections
      }, 3000);

    } catch (err) {
      setError(err.response?.data?.message || 'Error al crear la relación');
      console.error('Error:', err);
    } finally {
      setCreating(false);
    }
  };

  const getAvailableUsuarios2 = () => {
    if (!usuario1) return usuarios;
    return usuarios.filter(user => user._id !== usuario1._id);
  };

  if (loading) {
    return (
      <div className="crear-relacion-loading">
        <div className="loading-spinner"></div>
        <p>Cargando usuarios...</p>
      </div>
    );
  }

  return (
    <div className="crear-relacion">
      <div className="crear-relacion-header">
        <h1>Crear Nueva Relación</h1>
        <p>Establece conexiones entre usuarios de la red social</p>
      </div>

      <div className="crear-relacion-container">
        <div className="usuarios-selection">
          <div className="usuario-selector">
            <h3>Seleccionar Primer Usuario</h3>
            <div className="usuarios-list">
              {usuarios.map((usuario) => (
                <div
                  key={usuario._id}
                  className={`usuario-item ${usuario1?._id === usuario._id ? 'selected' : ''}`}
                  onClick={() => handleUsuario1Select(usuario)}
                >
                  <div className="usuario-avatar">
                    {usuario.nombre.charAt(0).toUpperCase()}
                  </div>
                  <div className="usuario-details">
                    <h4>{usuario.nombre}</h4>
                    <p>{usuario.correo}</p>
                    <div className="usuario-stats">
                      <span>Edad: {usuario.edad}</span>
                      <span>Seguidores: {usuario.cantidadSeguidores}</span>
                      <span>Influencia: {usuario.influencia}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="usuario-selector">
            <h3>Seleccionar Segundo Usuario</h3>
            <div className="usuarios-list">
              {getAvailableUsuarios2().map((usuario) => (
                <div
                  key={usuario._id}
                  className={`usuario-item ${usuario2?._id === usuario._id ? 'selected' : ''} ${!usuario1 ? 'disabled' : ''}`}
                  onClick={() => usuario1 && handleUsuario2Select(usuario)}
                >
                  <div className="usuario-avatar">
                    {usuario.nombre.charAt(0).toUpperCase()}
                  </div>
                  <div className="usuario-details">
                    <h4>{usuario.nombre}</h4>
                    <p>{usuario.correo}</p>
                    <div className="usuario-stats">
                      <span>Edad: {usuario.edad}</span>
                      <span>Seguidores: {usuario.cantidadSeguidores}</span>
                      <span>Influencia: {usuario.influencia}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relacion-config">
          <div className="tipo-relacion">
            <h3>Tipo de Relación</h3>
            <div className="tipo-options">
              <div
                className={`tipo-option ${tipoRelacion === 'UNILATERAL' ? 'selected' : ''}`}
                onClick={() => handleTipoRelacionChange('UNILATERAL')}
              >
                <div className="tipo-icon">➡️</div>
                <div className="tipo-content">
                  <h4>Unilateral</h4>
                  <p>El primer usuario seguirá al segundo, pero no viceversa</p>
                </div>
              </div>
              <div
                className={`tipo-option ${tipoRelacion === 'AMISTAD' ? 'selected' : ''}`}
                onClick={() => handleTipoRelacionChange('AMISTAD')}
              >
                <div className="tipo-icon">↔️</div>
                <div className="tipo-content">
                  <h4>Amistad</h4>
                  <p>Ambos usuarios se seguirán mutuamente</p>
                </div>
              </div>
            </div>
          </div>

          {usuario1 && usuario2 && (
            <div className="relacion-preview">
              <h3>Vista Previa de la Relación</h3>
              <div className="preview-content">
                <div className="preview-user">
                  <div className="preview-avatar">
                    {usuario1.nombre.charAt(0).toUpperCase()}
                  </div>
                  <span>{usuario1.nombre}</span>
                </div>
                
                <div className="preview-arrow">
                  {tipoRelacion === 'UNILATERAL' ? '➡️' : '↔️'}
                </div>
                
                <div className="preview-user">
                  <div className="preview-avatar">
                    {usuario2.nombre.charAt(0).toUpperCase()}
                  </div>
                  <span>{usuario2.nombre}</span>
                </div>
              </div>
              <p className="preview-description">
                {tipoRelacion === 'UNILATERAL' 
                  ? `${usuario1.nombre} seguirá a ${usuario2.nombre}`
                  : `${usuario1.nombre} y ${usuario2.nombre} serán amigos`
                }
              </p>
            </div>
          )}

          {error && (
            <div className="error-message">
              <span className="error-icon">⚠️</span>
              {error}
            </div>
          )}

          {success && (
            <div className="success-message">
              <span className="success-icon">✅</span>
              {success}
            </div>
          )}

          <button
            onClick={handleCreateRelation}
            disabled={!usuario1 || !usuario2 || creating}
            className="create-relation-btn"
          >
            {creating ? (
              <>
                <div className="btn-spinner"></div>
                Creando Relación...
              </>
            ) : (
              'Crear Relación'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CrearRelacion;
