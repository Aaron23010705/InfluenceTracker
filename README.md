# InfluenceTracker - Aplicación MERN

Una aplicación web completa para el seguimiento y análisis de influencia en redes sociales, construida con el stack MERN (MongoDB, Express.js, React, Node.js).

## 🚀 Características

### Dashboard
- **Análisis General**: Vista completa de estadísticas de la red social
- **Usuarios Existentes**: Lista de todos los usuarios registrados
- **Top Influencers**: Ranking de usuarios con mayor influencia
- **Métricas en Tiempo Real**: Total de usuarios, relaciones y promedios

### Gestión de Usuarios
- **Crear Usuarios**: Formulario completo con validaciones
- **Lista de Usuarios**: Vista detallada con estadísticas individuales
- **Perfiles Completos**: Información de edad, seguidores, correo y conexiones

### Sistema de Relaciones
- **Crear Relaciones**: Interfaz intuitiva para conectar usuarios
- **Tipos de Conexión**:
  - **Amistad**: Seguimiento mutuo entre usuarios
  - **Unilateral**: Un usuario sigue a otro sin reciprocidad
- **Listas Dinámicas**: Selección inteligente que excluye usuarios ya seleccionados

### Simulador Viral
- **Efecto Viral**: Simula contenido que se vuelve viral
- **Conexiones Masivas**: Todos los usuarios siguen al seleccionado
- **Análisis de Impacto**: Métricas antes y después de la simulación
- **Influencia Instantánea**: Cálculo automático de nuevo nivel de influencia

## 🛠️ Tecnologías Utilizadas

### Backend
- **Node.js**: Runtime de JavaScript
- **Express.js**: Framework web
- **MongoDB**: Base de datos NoSQL
- **Mongoose**: ODM para MongoDB
- **CORS**: Configuración de políticas de origen cruzado

### Frontend
- **React**: Biblioteca de interfaz de usuario
- **Vite**: Herramienta de construcción rápida
- **React Router**: Navegación entre páginas
- **Axios**: Cliente HTTP para API calls
- **CSS3**: Estilos modernos con gradientes y animaciones

## 📋 Prerrequisitos

- Node.js (versión 16 o superior)
- MongoDB (instalado localmente o acceso a MongoDB Atlas)
- npm o yarn

## 🚀 Instalación y Configuración

### 1. Clonar el Repositorio
```bash
git clone <url-del-repositorio>
cd InfluenceTracker
```

### 2. Configurar el Backend

```bash
cd backend
npm install
```

Crear archivo `.env` en la carpeta `backend`:
```env
DB_URI=mongodb://localhost:27017/influencetracker
PORT=3000
```

### 3. Configurar el Frontend

```bash
cd frontend
npm install
```

### 4. Iniciar MongoDB
Asegúrate de que MongoDB esté ejecutándose en tu sistema:
```bash
# En Windows
net start MongoDB

# En macOS/Linux
sudo systemctl start mongod
```

### 5. Ejecutar la Aplicación

#### Backend (Terminal 1):
```bash
cd backend
npm run dev
```

#### Frontend (Terminal 2):
```bash
cd frontend
npm run dev
```

La aplicación estará disponible en:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000

## 📖 Uso de la Aplicación

### 1. Dashboard
- Accede a la página principal para ver el análisis general
- Observa las métricas de usuarios y relaciones
- Revisa el ranking de influencers

### 2. Crear Usuarios
- Navega a "Crear Usuario"
- Completa el formulario con:
  - Nombre completo
  - Edad (13-120 años)
  - Cantidad de seguidores base
  - Correo electrónico único
- El sistema calculará automáticamente la influencia inicial

### 3. Gestionar Relaciones
- Ve a "Crear Relación"
- Selecciona el primer usuario de la lista
- Elige el segundo usuario (se excluye automáticamente el primero)
- Decide el tipo de relación:
  - **Amistad**: Ambos se seguirán mutuamente
  - **Unilateral**: Solo el primero seguirá al segundo

### 4. Simulador Viral
- Accede al "Simulador Viral"
- Selecciona un usuario para simular el efecto viral
- Ejecuta la simulación para que todos los usuarios lo sigan
- Observa el incremento en influencia y seguidores

## 🗂️ Estructura del Proyecto

```
InfluenceTracker/
├── backend/
│   ├── src/
│   │   ├── config.js          # Configuración de la aplicación
│   │   ├── controller/
│   │   │   └── usersController.js  # Controladores de usuarios
│   │   ├── models/
│   │   │   └── Users.js       # Modelo de usuario
│   │   └── routes/
│   │       └── users.js       # Rutas de la API
│   ├── app.js                 # Configuración de Express
│   ├── database.js            # Conexión a MongoDB
│   ├── index.js               # Punto de entrada del servidor
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx     # Componente de navegación
│   │   │   └── Navbar.css
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx  # Página principal
│   │   │   ├── Usuarios.jsx   # Lista de usuarios
│   │   │   ├── CrearUsuario.jsx  # Formulario de usuario
│   │   │   ├── CrearRelacion.jsx # Gestión de relaciones
│   │   │   └── SimuladorViral.jsx # Simulador viral
│   │   ├── services/
│   │   │   └── api.js         # Servicios de API
│   │   ├── App.jsx            # Componente principal
│   │   ├── App.css            # Estilos globales
│   │   ├── index.css          # Estilos base
│   │   └── main.jsx           # Punto de entrada
│   └── package.json
└── README.md
```

## 🔧 API Endpoints

### Dashboard
- `GET /api/users/dashboard` - Obtener estadísticas generales

### Usuarios
- `GET /api/users/usuarios` - Obtener todos los usuarios
- `POST /api/users/usuarios` - Crear nuevo usuario
- `GET /api/users/usuarios/disponibles` - Obtener usuarios disponibles para relaciones

### Relaciones
- `POST /api/users/relaciones` - Crear nueva relación

### Simulador
- `POST /api/users/simulacion/viral` - Ejecutar simulación viral

## 🎨 Características de Diseño

- **Diseño Responsivo**: Adaptable a dispositivos móviles y desktop
- **Gradientes Modernos**: Paleta de colores atractiva
- **Animaciones Suaves**: Transiciones y efectos visuales
- **Interfaz Intuitiva**: Navegación clara y fácil de usar
- **Feedback Visual**: Mensajes de éxito y error claros

## 🚀 Funcionalidades Futuras

- [ ] Sistema de autenticación y autorización
- [ ] Análisis de tendencias temporales
- [ ] Exportación de datos a CSV/PDF
- [ ] Notificaciones en tiempo real
- [ ] Gráficos interactivos de influencia
- [ ] Sistema de categorías de usuarios
- [ ] API de integración con redes sociales reales

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia ISC. Ver el archivo `LICENSE` para más detalles.

## 👥 Autores

- **Tu Nombre** - *Desarrollo inicial* - [TuGitHub](https://github.com/tuusuario)

## 🙏 Agradecimientos

- Stack MERN por proporcionar una base sólida
- Comunidad de React por las mejores prácticas
- MongoDB por la flexibilidad en el manejo de datos
