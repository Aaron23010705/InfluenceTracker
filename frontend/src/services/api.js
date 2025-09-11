import axios from 'axios';

const API_BASE_URL = 'http://localhost:4000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 segundos de timeout
});

// Interceptor para requests
api.interceptors.request.use(
  (config) => {
    console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ API Request Error:', error);
    return Promise.reject(error);
  }
);

// Interceptor para responses
api.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('❌ API Response Error:', error.response?.status, error.response?.data || error.message);
    
    // Manejo de errores específicos
    if (error.code === 'ECONNREFUSED') {
      console.error('🔌 Error: No se puede conectar al backend. Asegúrate de que esté ejecutándose en http://localhost:4000');
    }
    
    return Promise.reject(error);
  }
);

// Dashboard
export const getDashboard = () => api.get('/users/dashboard');

// Usuarios
export const getUsers = () => api.get('/users/usuarios');
export const createUser = (userData) => api.post('/users/usuarios', userData);
export const getAvailableUsers = (excludeId) => {
  const params = excludeId ? `?excludeId=${excludeId}` : '';
  return api.get(`/users/usuarios/disponibles${params}`);
};

// Relaciones
export const createRelation = (relationData) => api.post('/users/relaciones', relationData);

// Simulador Viral
export const simularViral = (usuarioId) => api.post('/users/simulacion/viral', { usuarioId });

// Función para verificar la conexión con el backend
export const checkBackendConnection = async () => {
  try {
    const response = await api.get('/users/dashboard');
    console.log('✅ Backend conectado correctamente');
    return { connected: true, data: response.data };
  } catch (error) {
    console.error('❌ Error conectando con el backend:', error.message);
    return { connected: false, error: error.message };
  }
};

export default api;
