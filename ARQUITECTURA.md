# 🏗️ Arquitectura - Magys App

## 📊 Diagrama de Arquitectura General

```
┌─────────────────────────────────────────────────────────────────┐
│                        USUARIO FINAL                            │
│                                                                  │
│                  🌐 http://localhost:3000                       │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                      FRONTEND (Vue.js)                          │
│                                                                  │
│  ├─ Login.vue         (Autenticación)                           │
│  ├─ Register.vue      (Registro)                                │
│  ├─ Dashboard.vue     (Panel de usuario)                        │
│  └─ Chat.vue          (Chat con IA)                             │
│                                                                  │
│  ├─ Router (Vue Router)                                         │
│  ├─ API Client (Axios)                                          │
│  └─ Local Storage (Token JWT)                                   │
│                                                                  │
│       Puerto: 3000  |  Build: Vite                              │
└─────────────────────────────────────────────────────────────────┘
                 ↕ (HTTP + Bearer Token JWT)
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND (Node.js/Express)                    │
│                                                                  │
│              🔌 http://localhost:5000/api                       │
│                                                                  │
│  Routes:                                                         │
│  ├─ /auth/register        → authController                      │
│  ├─ /auth/login           → authController                      │
│  ├─ /user/datos           → userController                      │
│  ├─ /user/agregar-saldo   → userController                      │
│  ├─ /user/transaccion     → userController                      │
│  ├─ /user/transacciones   → userController                      │
│  ├─ /chat/mensaje         → chatController → aiEngine           │
│  └─ /chat/historial       → chatController                      │
│                                                                  │
│  Middleware:                                                     │
│  ├─ CORS Enabled                                                │
│  ├─ JWT Authentication (authMiddleware)                         │
│  └─ Express Validator                                           │
│                                                                  │
│       Puerto: 5000  |  Runtime: Node.js                         │
└─────────────────────────────────────────────────────────────────┘
                 ↕ (mssql driver)
┌─────────────────────────────────────────────────────────────────┐
│                  BASE DE DATOS (SQL Server)                     │
│                                                                  │
│  🗄️ http://localhost:1433                                       │
│                                                                  │
│  Database: magis_db                                              │
│  │                                                               │
│  ├─ Users                (Cuentas de usuario)                   │
│  ├─ Transactions         (Historial de transacciones)           │
│  ├─ ChatMessages         (Historial de chats)                   │
│  └─ AIKeywords           (Respuestas predefinidas IA)           │
│                                                                  │
│       Puerto: 1433  |  Versión: 2019+                           │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Flujo de Datos - Registro de Usuario

```
Usuario clicks "Registrarse"
         ↓
Frontend: Register.vue (formulario)
         ↓
Validación local (email, contraseña min 6 chars)
         ↓
POST /api/auth/register {nombre, email, password}
         ↓
Backend: authController.register()
         ↓
Validar entrada (express-validator)
         ↓
¿Email ya existe? → Sí: Error 400 → No: Continuar
         ↓
Hash de contraseña (bcryptjs.hash)
         ↓
INSERT en tabla Users
         ↓
Generar JWT (jsonwebtoken)
         ↓
Response {token, userId, user}
         ↓
Frontend: localStorage.setItem('token')
         ↓
Redirigir a /dashboard
```

---

## 🔄 Flujo de Datos - Realizar Transacción

```
Usuario ingresa monto y tipo de transacción
         ↓
Frontend: Dashboard.vue
         ↓
POST /api/user/transaccion {tipo, monto}
         ↓
Backend: authMiddleware (valida JWT)
         ↓
userController.performTransaction()
         ↓
Obtener usuario actual
         ↓
¿Saldo suficiente? → No: Error 400 → Sí: Continuar
         ↓
Calcular Magys: floor(monto / 10)
         ↓
UPDATE Users (saldo, magys)
         ↓
INSERT en tabla Transactions
         ↓
Response {nuevoSaldo, nuevosMagys, magysGanados}
         ↓
Frontend: Actualizar UI
         ↓
Mostrar confirmación con Magys ganados
```

---

## 💬 Flujo de Datos - Chat con IA

```
Usuario escribe mensaje
         ↓
Frontend: Chat.vue
         ↓
POST /api/chat/mensaje {mensaje}
         ↓
Backend: authMiddleware (valida JWT)
         ↓
chatController.sendMessage()
         ↓
aiEngine.findResponse(mensaje)
         ↓
Cargar palabras clave de BD
         ↓
¿Mensaje contiene alguna palabra clave?
         │
         ├─ Sí → Buscar respuesta asociada
         │        ↓
         │        Response encontrada
         │
         └─ No → Respuesta por defecto
         ↓
aiEngine.saveMessage() → Guardar en BD
         ↓
Response {userMessage, aiResponse, timestamp}
         ↓
Frontend: Mostrar en chat
         ↓
Scroll al último mensaje
```

---

## 🔐 Flujo de Autenticación

```
1. REGISTRO/LOGIN
   ├─ Cliente: POST /auth/register o /auth/login
   ├─ Servidor: Validar datos
   ├─ Servidor: Hash contraseña (bcryptjs)
   ├─ Servidor: Generar JWT (secret + payload + expiración)
   └─ Respuesta: {token, user}

2. ALMACENAMIENTO
   ├─ Cliente: localStorage.setItem('token', token)
   └─ Cliente: Redirigir a /dashboard

3. PETICIONES POSTERIORES
   ├─ Cliente: Authorization: Bearer <token>
   ├─ Servidor: authMiddleware valida token
   ├─ Servidor: jwt.verify(token, secret)
   ├─ ¿Válido? → Extraer userId
   └─ Continuar con petición o Error 401

4. LOGOUT
   ├─ Cliente: localStorage.removeItem('token')
   ├─ Cliente: Redirigir a /login
   └─ Servidor: No requiere nada
```

---

## 📦 Estructura de Componentes

```
Frontend (Vue.js)
│
├─ App.vue (Router View)
│
├─ Views/
│  ├─ Login.vue
│  │  └─ Formulario login + API call
│  │
│  ├─ Register.vue
│  │  └─ Formulario registro + API call
│  │
│  ├─ Dashboard.vue
│  │  ├─ Mostrar usuario (nombre, email)
│  │  ├─ Cards (saldo, magys)
│  │  ├─ Agregar saldo
│  │  ├─ Realizar transacción
│  │  └─ Historial transacciones
│  │
│  └─ Chat.vue
│     ├─ Zona de mensajes
│     └─ Input de mensaje
│
├─ Router/
│  └─ index.js (Rutas y guards)
│
└─ API/
   └─ api.js (Cliente Axios + interceptores)
```

---

## 🗄️ Estructura de Controladores (Backend)

```
Controllers/
│
├─ authController.js
│  ├─ register(req, res)
│  │  ├─ Validar entrada
│  │  ├─ Verificar email existente
│  │  ├─ Hash contraseña
│  │  ├─ Insertar usuario
│  │  └─ Generar token
│  │
│  └─ login(req, res)
│     ├─ Validar entrada
│     ├─ Buscar usuario por email
│     ├─ Comparar contraseña
│     └─ Generar token
│
├─ userController.js
│  ├─ getUserData(req, res)
│  │  └─ SELECT usuario + saldo + magys
│  │
│  ├─ performTransaction(req, res)
│  │  ├─ Validar monto
│  │  ├─ Verificar saldo
│  │  ├─ Calcular magys
│  │  ├─ UPDATE usuario
│  │  └─ INSERT transacción
│  │
│  ├─ getTransactionHistory(req, res)
│  │  └─ SELECT transacciones ORDER BY fecha
│  │
│  └─ addBalance(req, res)
│     ├─ Validar monto
│     ├─ UPDATE saldo
│     └─ INSERT transacción
│
└─ chatController.js
   ├─ sendMessage(req, res)
   │  ├─ Obtener respuesta IA
   │  ├─ Guardar mensaje
   │  └─ Responder
   │
   └─ getChatHistory(req, res)
      └─ SELECT mensajes con límite
```

---

## 🎯 Flujo de Rutas

```
Login anónimo:
GET / → /login
POST /api/auth/login → Token
localStorage.setItem('token')
Redirect: /dashboard

Usuario autenticado:
GET /dashboard → Protegido (require token)
GET /chat → Protegido (require token)
GET /login → Redirigir a /dashboard
GET /register → Redirigir a /dashboard

API Protegida:
GET /api/user/* → Middleware: authMiddleware
POST /api/user/* → Middleware: authMiddleware
GET /api/chat/* → Middleware: authMiddleware
POST /api/chat/* → Middleware: authMiddleware
```

---

## 💾 Modelo de Datos Relacional

```
Users (PK: id)
│   ├─ id
│   ├─ nombre
│   ├─ email (UNIQUE)
│   ├─ password (HASHED)
│   ├─ saldo
│   ├─ magys
│   └─ fechaCreacion
│
├─→ Transactions (FK: usuarioId)
│   ├─ id
│   ├─ usuarioId
│   ├─ tipo
│   ├─ monto
│   ├─ magysGanados
│   ├─ descripcion
│   └─ fechaTransaccion
│
└─→ ChatMessages (FK: usuarioId)
    ├─ id
    ├─ usuarioId
    ├─ mensaje
    ├─ respuesta
    └─ fechaMensaje

AIKeywords (Tabla global, sin FK)
├─ id
├─ palabrasClave (JSON)
├─ respuesta
└─ categoria
```

---

## 🚀 Ciclo de Vida - Desarrollo a Producción

```
DESARROLLO
│
├─ npm install (backend)
├─ npm install (frontend)
├─ Crear .env
├─ npm run dev (backend + frontend)
└─ Probar en http://localhost:3000

BUILD
│
├─ Backend: npm start
├─ Frontend: npm run build
└─ dist/ generado

DEPLOYMENT
│
├─ Copiar backend a servidor
├─ Copiar frontend/dist a servidor web
├─ Configurar .env en producción
├─ Configurar SQL Server
└─ Iniciar con pm2 o similar
```

---

## 📊 Estadísticas del Proyecto

| Métrica | Valor |
|---------|-------|
| Archivos Backend | 13 |
| Archivos Frontend | 8 |
| Endpoints API | 9 |
| Tablas BD | 4 |
| Componentes Vue | 4 |
| Controladores | 3 |
| Rutas | 3 |
| Líneas de código (aprox.) | 3500+ |

---

## 🔗 Relaciones y Dependencias

```
Frontend Dependencies:
├─ vue 3.3.4
├─ axios 1.5.0
├─ vue-router 4.2.4
└─ vite 4.4.9

Backend Dependencies:
├─ express 4.18.2
├─ mssql 9.1.1
├─ bcryptjs 2.4.3
├─ jsonwebtoken 9.1.2
├─ cors 2.8.5
├─ express-validator 7.0.0
└─ dotenv 16.3.1

Database Driver:
└─ mssql (nativo, sin ORM)
```

---

**Esta arquitectura permite:** 
- ✅ Escalabilidad horizontal (agregar más servidores)
- ✅ Separación clara de responsabilidades
- ✅ Seguridad mediante JWT y bcrypt
- ✅ Fácil mantenimiento y extensión
- ✅ Soporte para múltiples clientes (web, móvil, etc.)
