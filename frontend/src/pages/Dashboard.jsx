import React, { useState, useEffect } from 'react';
import { getDashboard, checkBackendConnection } from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [backendConnected, setBackendConnected] = useState(false);

  useEffect(() => {
    checkConnection();
  }, []);

  const checkConnection = async () => {
    const connection = await checkBackendConnection();
    setBackendConnected(connection.connected);
    
    if (connection.connected) {
      fetchDashboardData();
    } else {
      setError('No se puede conectar al backend. Asegúrate de que esté ejecutándose en http://localhost:4000');
      setLoading(false);
    }
  };

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await getDashboard();
      setDashboardData(response.data.data);
      setError(null);
    } catch (err) {
      setError('Error al cargar los datos del dashboard');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Cargando dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-error">
        <h3>Error de Conexión</h3>
        <p>{error}</p>
        <div className="connection-status">
          <div className={`status-indicator ${backendConnected ? 'connected' : 'disconnected'}`}>
            {backendConnected ? '🟢 Conectado' : '🔴 Desconectado'}
          </div>
        </div>
        <button onClick={checkConnection} className="retry-button">
          Reintentar Conexión
        </button>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard - Análisis General</h1>
        <p>Vista general de la red social y métricas de influencia</p>
        <div className="connection-status">
          <div className={`status-indicator ${backendConnected ? 'connected' : 'disconnected'}`}>
            {backendConnected ? '🟢 Backend Conectado' : '🔴 Backend Desconectado'}
          </div>
        </div>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>Total Usuarios</h3>
            <p className="stat-number">{dashboardData?.totalUsuarios || 0}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🔗</div>
          <div className="stat-content">
            <h3>Total Relaciones</h3>
            <p className="stat-number">{dashboardData?.totalRelaciones || 0}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <div className="stat-content">
            <h3>Promedio Influencia</h3>
            <p className="stat-number">
              {dashboardData?.topInfluencers?.length > 0 
                ? Math.round(
                    dashboardData.topInfluencers.reduce((acc, user) => acc + user.influencia, 0) / 
                    dashboardData.topInfluencers.length
                  )
                : 0
              }
            </p>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="top-influencers">
          <h2>🏆 Top Influencers</h2>
          <div className="influencers-list">
            {dashboardData?.topInfluencers?.map((user, index) => (
              <div key={user._id} className="influencer-card">
                <div className="influencer-rank">#{index + 1}</div>
                <div className="influencer-info">
                  <h4>{user.nombre}</h4>
                  <p className="influencer-email">{user.correo}</p>
                  <div className="influencer-stats">
                    <span className="stat">
                      <strong>{user.estadisticas?.totalSeguidores || 0}</strong> seguidores
                    </span>
                    <span className="stat">
                      <strong>{user.estadisticas?.totalSiguiendo || 0}</strong> siguiendo
                    </span>
                    <span className="stat influence">
                      <strong>{user.influencia}</strong> influencia
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="recent-users">
          <h2>👤 Usuarios Recientes</h2>
          <div className="users-list">
            {dashboardData?.usuariosRecientes?.map((user) => (
              <div key={user._id} className="user-card">
                <div className="user-info">
                  <h4>{user.nombre}</h4>
                  <p>{user.correo}</p>
                  <div className="user-details">
                    <span>Edad: {user.edad}</span>
                    <span>Seguidores: {user.cantidadSeguidores}</span>
                  </div>
                </div>
                <div className="user-date">
                  {new Date(user.createdAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
