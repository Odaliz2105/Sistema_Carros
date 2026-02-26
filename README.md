# 🚗 Frontend - Sistema de Renta de Carros

## 📋 Descripción

Frontend moderno y responsivo para el sistema de gestión de renta de carros, desarrollado con React, Vite y TailwindCSS. Conectado con backend RESTful API para autenticación y gestión de clientes, vehículos y reservas.

## 🛠️ Tecnologías

- **React 18** - Framework principal
- **Vite** - Build tool y development server
- **React Router DOM** - Navegación y rutas
- **Axios** - Cliente HTTP para API calls
- **TailwindCSS** - Framework CSS para estilos
- **Context API** - Manejo de estado global (autenticación)
- **LocalStorage** - Persistencia de token JWT

## 🚀 Instalación y Ejecución

### Prerrequisitos
- Node.js 16+ 
- npm o yarn

### Pasos

1. **Clonar el repositorio**
```bash
git clone https://github.com/Odaliz2105/Frontend_Sistema_RentaCarros.git
cd Frontend_Sistema_RentaCarros
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
```bash
# Crear archivo .env en la raíz
VITE_API_URL=http://localhost:5000/api
# O para producción:
VITE_API_URL=https://e-f-gestion-carros.onrender.com/api
```

4. **Iniciar servidor de desarrollo**
```bash
npm run dev
```

5. **Abrir en navegador**
```
http://localhost:5173
```

## 📁 Estructura del Proyecto

```
Frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── Modal.jsx       # Modal genérico
│   │   ├── Modal.css       # Estilos del modal
│   │   ├── PrivateRoute.jsx # Rutas protegidas
│   │   └── Sidebar.jsx    # Navegación lateral
│   ├── context/           # Context API
│   │   └── AuthContext.jsx # Contexto de autenticación
│   ├── hooks/            # Hooks personalizados
│   │   └── useAuth.js    # Hook de autenticación
│   ├── pages/            # Páginas principales
│   │   ├── Dashboard.jsx  # Panel principal
│   │   ├── Clientes.jsx   # CRUD Clientes
│   │   ├── Vehiculos.jsx  # CRUD Vehículos
│   │   ├── Reservas.jsx   # CRUD Reservas
│   │   └── Login.jsx     # Inicio de sesión
│   ├── services/         # Servicios API
│   │   └── api.js       # Configuración Axios y endpoints
│   ├── styles/           # Estilos globales
│   │   └── index.css    # CSS base y variables
│   ├── App.jsx          # Componente principal y rutas
│   └── main.jsx         # Punto de entrada
├── .env                 # Variables de entorno
├── package.json         # Dependencias y scripts
└── README.md           # Este archivo
```

## 🔐 Autenticación

- **JWT Token** almacenado en localStorage
- **Rutas protegidas** con PrivateRoute component
- **Context API** para manejo de estado de usuario
- **Redirección automática** al dashboard si está autenticado

## 📱 Módulos Principales

### 🔐 Login
- Formulario de autenticación con email y contraseña
- Validación de credenciales con backend
- Almacenamiento seguro de JWT token
- Redirección automática al dashboard

### 📊 Dashboard
- Panel principal con bienvenida
- Estadísticas básicas del sistema
- Navegación rápida a todos los módulos
- Información del usuario autenticado

### 👥 Clientes
- **CRUD completo** de clientes
- Campos: cédula, nombre, apellido, ciudad, email, teléfono, dirección, fecha_nacimiento
- Búsqueda en tiempo real
- Validación de formularios
- Confirmación de eliminación

### 🚗 Vehículos
- **CRUD completo** de vehículos
- Campos: marca, modelo, placa, año_fabricación, color, kilometraje, descripción, tipo_vehículo
- Búsqueda por marca, modelo, placa, color, tipo
- Validación de datos específicos (año entre 1990-2030)
- Visualización de color con indicador visual

### 📅 Reservas
- **CRUD completo** de reservas
- Selección múltiple de vehículos disponibles
- Gestión de fechas de inicio y fin
- Asignación de clientes
- Cálculo automático de totales
- Validación de disponibilidad

## 🎨 Diseño y UX

- **Diseño moderno** con TailwindCSS
- **Interfaz responsiva** para todos los dispositivos
- **Animaciones suaves** y transiciones
- **Indicadores visuales** de estado (loading, error, success)
- **Confirmaciones** para acciones destructivas
- **Búsqueda en tiempo real** en todos los módulos
- **Modales** para formularios de creación/edición

## 🔧 Configuración de API

### Endpoints disponibles
```javascript
// Autenticación
POST /api/auth/login

// Clientes
GET    /api/clientes
POST   /api/clientes
PUT    /api/clientes/:id
DELETE /api/clientes/:id

// Vehículos
GET    /api/vehiculos
POST   /api/vehiculos
PUT    /api/vehiculos/:id
DELETE /api/vehiculos/:id

// Reservas
GET    /api/reservas
POST   /api/reservas
PUT    /api/reservas/:id
DELETE /api/reservas/:id
```

### Configuración Axios
```javascript
// Base URL desde variables de entorno
baseURL: import.meta.env.VITE_API_URL

// Headers automáticos
headers: {
  'Authorization': `Bearer ${token}`,
  'Content-Type': 'application/json'
}
```

## 🚀 Scripts Disponibles

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Build para producción
npm run preview   # Preview del build
npm run lint      # Linting del código
```

## 🌍 Variables de Entorno

```bash
# .env
VITE_API_URL=http://localhost:5000/api  # Desarrollo
VITE_API_URL=https://api-production.com/api  # Producción
```

## 🔒 Seguridad

- **JWT Token** para autenticación
- **Rutas protegidas** con PrivateRoute
- **Validación de formularios** en frontend
- **Sanitización de datos** antes de enviar al backend
- **Headers de seguridad** configurados en Axios

## 📱 Características Técnicas

- **SPA (Single Page Application)** con React Router
- **State management** con Context API
- **Component-based architecture**
- **Responsive design** con TailwindCSS
- **Error boundaries** para manejo de errores
- **Loading states** para mejor UX
- **Form validation** nativa de HTML5

## 🐛 Solución de Problemas Comunes

### Error de conexión al backend
- Verificar que el backend esté corriendo
- Confirmar la URL en `.env`
- Revisar CORS en el backend

### Error de autenticación
- Limpiar localStorage
- Verificar credenciales
- Confirmar endpoint de login

### Error de compilación
- Verificar instalación de dependencias
- Limpiar cache: `npm cache clean --force`
- Reinstalar: `rm -rf node_modules && npm install`

## 📝 Notas de Desarrollo

- El frontend está diseñado para ser **stateless** excepto por autenticación
- Todos los datos se obtienen del backend **en tiempo real**
- Los formularios tienen **validación HTML5** y **validación backend**
- El diseño es **fully responsive** y **mobile-first**
- Los componentes son **reutilizables** y **modulares**

## 🤝 Contribución

1. Fork del repositorio
2. Crear feature branch: `git checkout -b feature/nueva-funcionalidad`
3. Commit de cambios: `git commit -m 'Agregar nueva funcionalidad'`
4. Push al branch: `git push origin feature/nueva-funcionalidad`
5. Pull Request

## 📄 Licencia

MIT License - Ver archivo LICENSE para más detalles

## 📞 Contacto

- **Desarrollador:** Odaliz Aracely
- **GitHub:** @Odaliz2105
- **Email:** [tu-email@ejemplo.com]

---

**Frontend listo para producción** 🚀
