# Magys App - Sistema de Gestión de Saldo y Puntos de Fidelidad

Aplicación completa para gestionar saldo, acumular puntos de fidelidad (Magys) y chatear con una IA llamada Magdy.

## 🚀 Características Principales

### Autenticación
- ✅ Registro de nuevos usuarios
- ✅ Inicio de sesión seguro con JWT
- ✅ Validación de correos duplicados
- ✅ Contraseñas encriptadas con bcryptjs

### Panel de Usuario
- ✅ Visualización de saldo actual
- ✅ Visualización de puntos Magys acumulados
- ✅ Gestión de transacciones (agregar saldo, realizar compras/pagos)
- ✅ Cálculo automático de Magys (1 Magys cada 10 unidades gastadas)
- ✅ Historial completo de transacciones

### Chat con IA (Magdy)
- ✅ Chatbot basado en palabras clave
- ✅ Respuestas predefinidas para consultas comunes
- ✅ Historial de conversaciones
- ✅ Categorización de respuestas

## 📋 Requisitos

- Node.js (v14 o superior)
- SQL Server (2019 o superior)
- npm o yarn

## 🔧 Configuración Inicial

### 1. Backend (Node.js + Express)

```bash
cd backend
npm install
```

Crear archivo `.env`:
```env
PORT=5000
MSSQL_SERVER=localhost
MSSQL_DATABASE=magis_db
MSSQL_USER=sa
MSSQL_PASSWORD=YourPassword123
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

Iniciar servidor:
```bash
npm run dev
```

### 2. Frontend (Vue.js)

```bash
cd frontend
npm install
```

Iniciar servidor de desarrollo:
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## 📦 Estructura del Proyecto

```
magis-tp/
├── backend/
│   ├── src/
│   │   ├── api/           # Cliente de API
│   │   ├── config/        # Configuración de BD
│   │   ├── controllers/   # Lógica de negocio
│   │   ├── middleware/    # Middlewares (autenticación)
│   │   ├── routes/        # Rutas de la API
│   │   ├── ai/            # Motor de IA
│   │   └── server.js      # Punto de entrada
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── api/           # Cliente Axios
    │   ├── router/        # Configuración Vue Router
    │   ├── views/         # Páginas principales
    │   ├── App.vue
    │   └── main.js
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## 🔌 API Endpoints

### Autenticación
- `POST /api/auth/register` - Registrar nuevo usuario
- `POST /api/auth/login` - Iniciar sesión

### Usuario
- `GET /api/user/datos` - Obtener datos del usuario
- `POST /api/user/agregar-saldo` - Agregar saldo
- `POST /api/user/transaccion` - Realizar transacción
- `GET /api/user/transacciones` - Obtener historial

### Chat
- `POST /api/chat/mensaje` - Enviar mensaje a Magdy
- `GET /api/chat/historial` - Obtener historial de chat

## 🗄️ Base de Datos

El sistema crea automáticamente las siguientes tablas:

### Users
```sql
- id (PK)
- nombre
- email (UNIQUE)
- password (hashed)
- saldo
- magys
- fechaCreacion
```

### Transactions
```sql
- id (PK)
- usuarioId (FK)
- tipo (pago, compra, ingreso)
- monto
- magysGanados
- descripcion
- fechaTransaccion
```

### ChatMessages
```sql
- id (PK)
- usuarioId (FK)
- mensaje
- respuesta
- fechaMensaje
```

### AIKeywords
```sql
- id (PK)
- palabrasClave (JSON)
- respuesta
- categoria
```

## 💰 Sistema de Magys

Los puntos Magys se ganan con cada transacción:
- **Fórmula**: Magys ganados = Math.floor(monto / 10)
- **Ejemplo**: Una compra de $100 = 10 Magys

## 🤖 Sistema de IA (Magdy)

Magdy es un chatbot que responde basado en palabras clave predefinidas:

```javascript
Categorías de respuestas:
- saludo (hola, buenos días)
- saldo (saldo, balance, cuánto tengo)
- magys (puntos, fidelidad, recompensas)
- transaccion (transferencia, pago)
- soporte (ayuda, problema)
- agradecimiento (gracias)
- despedida (adiós, hasta luego)
```

## 🔐 Seguridad

- ✅ Contraseñas encriptadas con bcryptjs
- ✅ Autenticación por JWT
- ✅ Middleware de protección en rutas
- ✅ Validación de entrada en servidor
- ✅ CORS configurado

## 🚀 Próximas Mejoras

- [ ] Sistema de notificaciones en tiempo real
- [ ] Exportar historial de transacciones
- [ ] Mejorar IA con NLP
- [ ] Dashboard administrativo
- [ ] Móvil app (React Native/Flutter)
- [ ] Autenticación con OAuth

## 📝 Licencia

Proyecto de código abierto - Libre para usar y modificar

## 👥 Autor

Desarrollado para la gestión de saldo y puntos de fidelidad

---

**¿Necesitas ayuda?** Revisa los archivos README en cada carpeta (backend/ y frontend/)
