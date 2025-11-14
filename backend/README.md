# Magys App - Backend

Backend de la aplicación Magys desarrollado con Node.js, Express y SQL Server

## Instalación

```bash
npm install
```

## Configuración

Crear archivo `.env` basado en `.env.example`:

```env
PORT=5000
MSSQL_SERVER=localhost
MSSQL_DATABASE=magis_db
MSSQL_USER=sa
MSSQL_PASSWORD=YourPassword123
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

## Desarrollo

```bash
npm run dev
```

## Producción

```bash
npm start
```

El servidor estará disponible en `http://localhost:5000`

## Estructura del Proyecto

```
src/
├── config/
│   ├── database.js      # Configuración y conexión a SQL Server
│   └── initDB.js        # Inicialización de tablas y datos
├── controllers/
│   ├── authController.js    # Lógica de registro y login
│   ├── userController.js    # Lógica de usuario y transacciones
│   └── chatController.js    # Lógica del chat
├── middleware/
│   └── auth.js          # Middleware de autenticación JWT
├── routes/
│   ├── authRoutes.js    # Rutas de autenticación
│   ├── userRoutes.js    # Rutas de usuario
│   └── chatRoutes.js    # Rutas de chat
├── ai/
│   └── aiEngine.js      # Motor de IA con palabras clave
└── server.js            # Punto de entrada
```

## Dependencias Principales

- **express**: Framework web
- **mssql**: Cliente SQL Server
- **bcryptjs**: Encriptación de contraseñas
- **jsonwebtoken**: Tokens JWT
- **cors**: Control de acceso CORS
- **express-validator**: Validación de entrada

## API Endpoints

### Autenticación

#### POST /api/auth/register
Registrar nuevo usuario

**Request:**
```json
{
  "nombre": "Juan Pérez",
  "email": "juan@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "mensaje": "Usuario registrado exitosamente",
  "userId": 1,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "nombre": "Juan Pérez",
    "email": "juan@example.com"
  }
}
```

#### POST /api/auth/login
Iniciar sesión

**Request:**
```json
{
  "email": "juan@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "mensaje": "Inicio de sesión exitoso",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "nombre": "Juan Pérez",
    "email": "juan@example.com",
    "saldo": 100.50,
    "magys": 10
  }
}
```

### Usuario

#### GET /api/user/datos
Obtener datos del usuario autenticado

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "user": {
    "id": 1,
    "nombre": "Juan Pérez",
    "email": "juan@example.com",
    "saldo": 100.50,
    "magys": 10,
    "fechaCreacion": "2024-11-12T10:30:00Z"
  }
}
```

#### POST /api/user/agregar-saldo
Agregar saldo a la cuenta

**Headers:** `Authorization: Bearer <token>`

**Request:**
```json
{
  "monto": 50.00,
  "descripcion": "Ingreso inicial"
}
```

**Response:**
```json
{
  "mensaje": "Saldo agregado exitosamente",
  "nuevoSaldo": 150.50
}
```

#### POST /api/user/transaccion
Realizar una transacción (compra, pago)

**Headers:** `Authorization: Bearer <token>`

**Request:**
```json
{
  "tipo": "compra",
  "monto": 25.00,
  "descripcion": "Compra en tienda"
}
```

**Response:**
```json
{
  "mensaje": "Transacción realizada exitosamente",
  "nuevoSaldo": 125.50,
  "nuevosMagys": 12,
  "magysGanados": 2
}
```

#### GET /api/user/transacciones
Obtener historial de transacciones

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "transacciones": [
    {
      "id": 1,
      "tipo": "compra",
      "monto": 25.00,
      "magysGanados": 2,
      "descripcion": "Compra en tienda",
      "fechaTransaccion": "2024-11-12T10:35:00Z"
    }
  ]
}
```

### Chat

#### POST /api/chat/mensaje
Enviar mensaje a Magdy (IA)

**Headers:** `Authorization: Bearer <token>`

**Request:**
```json
{
  "mensaje": "¿Cuál es mi saldo?"
}
```

**Response:**
```json
{
  "userMessage": "¿Cuál es mi saldo?",
  "aiResponse": "Puedes ver tu saldo actual en el panel principal...",
  "timestamp": "2024-11-12T10:40:00Z"
}
```

#### GET /api/chat/historial
Obtener historial de chat

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `limit` (opcional): Número de mensajes a obtener (default: 20)

**Response:**
```json
{
  "historial": [
    {
      "id": 1,
      "mensaje": "¿Cuál es mi saldo?",
      "respuesta": "Puedes ver tu saldo actual en el panel principal...",
      "fechaMensaje": "2024-11-12T10:40:00Z"
    }
  ]
}
```

## Variables de Entorno

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| PORT | Puerto del servidor | 5000 |
| MSSQL_SERVER | Servidor SQL | localhost |
| MSSQL_DATABASE | Base de datos | magis_db |
| MSSQL_USER | Usuario SQL | sa |
| MSSQL_PASSWORD | Contraseña SQL | YourPassword123 |
| JWT_SECRET | Clave JWT | your_jwt_secret_key_here |
| NODE_ENV | Entorno | development |

## 🔐 Autenticación

El backend usa JWT (JSON Web Tokens) para autenticación:

1. El cliente envía credenciales al login
2. El servidor valida y genera un token JWT
3. El cliente incluye el token en el header: `Authorization: Bearer <token>`
4. El middleware valida el token en cada petición protegida

## 🤖 Motor de IA

Magdy funciona con un sistema de palabras clave almacenadas en BD:

```javascript
// Ejemplo de palabra clave
{
  "keywords": ["hola", "buenos días"],
  "response": "¡Hola! Bienvenido a Magdy. ¿Cómo puedo ayudarte?",
  "category": "saludo"
}
```

El sistema busca coincidencias en los mensajes del usuario y devuelve respuestas predefinidas.

## 📊 Sistema de Magys

Cada transacción genera puntos:
```
Magys = Math.floor(monto / 10)
```

Ejemplo:
- $10 gastados = 1 Magys
- $50 gastados = 5 Magys
- $100 gastados = 10 Magys

---

Para más información sobre el frontend, ver `/frontend/README.md`
