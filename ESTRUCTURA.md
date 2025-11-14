# 📁 Estructura del Proyecto Magys App

```
magis-tp/
│
├── 📄 README.md                    # Documentación principal
├── 📄 SETUP.md                     # Guía de instalación rápida
├── 📄 EJEMPLOS.md                  # Ejemplos de uso y API
├── 📄 .gitignore                   # Configuración Git
├── 📄 docker-compose.yml           # Configuración Docker (opcional)
│
├── 📁 backend/                     # SERVIDOR NODE.JS + EXPRESS
│   ├── 📁 src/
│   │   ├── 📁 config/
│   │   │   ├── 📄 database.js          # Configuración conexión SQL Server
│   │   │   └── 📄 initDB.js            # Inicialización de tablas e IA
│   │   │
│   │   ├── 📁 controllers/
│   │   │   ├── 📄 authController.js    # Lógica: registro/login
│   │   │   ├── 📄 userController.js    # Lógica: usuario y transacciones
│   │   │   └── 📄 chatController.js    # Lógica: chat con IA
│   │   │
│   │   ├── 📁 middleware/
│   │   │   └── 📄 auth.js              # Middleware JWT
│   │   │
│   │   ├── 📁 routes/
│   │   │   ├── 📄 authRoutes.js        # Rutas: /api/auth
│   │   │   ├── 📄 userRoutes.js        # Rutas: /api/user
│   │   │   └── 📄 chatRoutes.js        # Rutas: /api/chat
│   │   │
│   │   ├── 📁 ai/
│   │   │   └── 📄 aiEngine.js          # Motor de IA (palabras clave)
│   │   │
│   │   └── 📄 server.js                # Punto de entrada principal
│   │
│   ├── 📄 package.json             # Dependencias Node
│   ├── 📄 .env.example             # Variables de entorno (ejemplo)
│   ├── 📄 .gitignore               # Archivos a ignorar
│   ├── 📄 .eslintrc.js             # Configuración ESLint (opcional)
│   ├── 📄 Dockerfile               # Imagen Docker
│   └── 📄 README.md                # Documentación backend
│
└── 📁 frontend/                    # CLIENTE VUE.JS
    ├── 📁 src/
    │   ├── 📁 api/
    │   │   └── 📄 api.js               # Cliente Axios + interceptores
    │   │
    │   ├── 📁 router/
    │   │   └── 📄 index.js             # Configuración Vue Router
    │   │
    │   ├── 📁 views/
    │   │   ├── 📄 Login.vue            # Página: Iniciar sesión
    │   │   ├── 📄 Register.vue         # Página: Registro
    │   │   ├── 📄 Dashboard.vue        # Página: Panel de usuario
    │   │   └── 📄 Chat.vue             # Página: Chat con Magdy
    │   │
    │   ├── 📄 App.vue                  # Componente raíz
    │   └── 📄 main.js                  # Punto de entrada
    │
    ├── 📄 index.html               # HTML principal
    ├── 📄 package.json             # Dependencias Node
    ├── 📄 vite.config.js           # Configuración Vite
    ├── 📄 .gitignore               # Archivos a ignorar
    ├── 📄 Dockerfile               # Imagen Docker
    └── 📄 README.md                # Documentación frontend
```

## 📊 Resumen de Archivos

### Backend (Total: 13 archivos)
- **Controllers**: 3 (auth, user, chat)
- **Routes**: 3 (auth, user, chat)
- **Config**: 2 (database, initDB)
- **Middleware**: 1 (auth)
- **AI**: 1 (aiEngine)
- **Otros**: 3 (server.js, package.json, .env.example)

### Frontend (Total: 8 archivos)
- **Views**: 4 (Login, Register, Dashboard, Chat)
- **API**: 1 (client)
- **Router**: 1 (index)
- **Otros**: 2 (App.vue, main.js)

### Configuración (Total: 7 archivos)
- Backend: 4 (.gitignore, .eslintrc.js, Dockerfile, README.md)
- Frontend: 3 (.gitignore, Dockerfile, README.md)
- Raíz: 4 (README.md, SETUP.md, EJEMPLOS.md, docker-compose.yml)

---

## 🔄 Flujo de Datos

```
Usuario abre navegador
         ↓
    Frontend (Vue.js)
    http://localhost:3000
         ↓
    [Login/Register]
         ↓
    Token JWT guardado
         ↓
    [Dashboard] → [Chat]
         ↓
    API Calls con token
         ↓
    Backend (Express)
    http://localhost:5000/api
         ↓
    [Auth] [User] [Chat]
         ↓
    SQL Server
    Base de datos magis_db
```

## 🗄️ Modelo de Datos

```
Users
├── id (PK)
├── nombre
├── email (UNIQUE)
├── password (hashed)
├── saldo
├── magys
└── fechaCreacion

Transactions
├── id (PK)
├── usuarioId (FK → Users)
├── tipo
├── monto
├── magysGanados
├── descripcion
└── fechaTransaccion

ChatMessages
├── id (PK)
├── usuarioId (FK → Users)
├── mensaje
├── respuesta
└── fechaMensaje

AIKeywords
├── id (PK)
├── palabrasClave (JSON)
├── respuesta
└── categoria
```

## 🔌 Endpoints API

```
AUTENTICACIÓN
├── POST   /api/auth/register
└── POST   /api/auth/login

USUARIO
├── GET    /api/user/datos
├── POST   /api/user/agregar-saldo
├── POST   /api/user/transaccion
└── GET    /api/user/transacciones

CHAT
├── POST   /api/chat/mensaje
└── GET    /api/chat/historial
```

## 📦 Dependencias Principales

### Backend
```json
{
  "express": "Framework web",
  "mssql": "Base de datos",
  "bcryptjs": "Encriptación",
  "jsonwebtoken": "Autenticación",
  "cors": "Control de acceso",
  "express-validator": "Validación"
}
```

### Frontend
```json
{
  "vue": "Framework UI",
  "axios": "Cliente HTTP",
  "vue-router": "Enrutamiento",
  "vite": "Build tool"
}
```

## 🚀 Puertos

| Servicio | Puerto | URL |
|----------|--------|-----|
| Backend | 5000 | http://localhost:5000 |
| Frontend | 3000 | http://localhost:3000 |
| SQL Server | 1433 | localhost:1433 |

## 🔐 Seguridad

```
Contraseña del usuario
         ↓
    bcryptjs.hash()
         ↓
Almacenada en BD
         ↓
Login: bcryptjs.compare()
         ↓
    JWT generado
         ↓
Cliente almacena token
         ↓
Cada petición: Bearer token
         ↓
Backend valida JWT
         ↓
Acceso a recursos
```

---

**Este proyecto implementa todos los requisitos funcionales solicitados**
