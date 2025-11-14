# 📚 Ejemplos de Uso - Magys App

## 🔐 Autenticación

### Registrar Usuario

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Juan Pérez",
    "email": "juan@example.com",
    "password": "password123"
  }'
```

**Respuesta:**
```json
{
  "mensaje": "Usuario registrado exitosamente",
  "userId": 1,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "nombre": "Juan Pérez",
    "email": "juan@example.com"
  }
}
```

### Iniciar Sesión

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "juan@example.com",
    "password": "password123"
  }'
```

## 👤 Operaciones de Usuario

### Obtener Datos del Usuario

```bash
curl http://localhost:5000/api/user/datos \
  -H "Authorization: Bearer tu_token_aqui"
```

**Respuesta:**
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

### Agregar Saldo

```bash
curl -X POST http://localhost:5000/api/user/agregar-saldo \
  -H "Authorization: Bearer tu_token_aqui" \
  -H "Content-Type: application/json" \
  -d '{
    "monto": 50.00,
    "descripcion": "Ingreso de cliente"
  }'
```

**Respuesta:**
```json
{
  "mensaje": "Saldo agregado exitosamente",
  "nuevoSaldo": 150.50
}
```

### Realizar Transacción (Compra)

```bash
curl -X POST http://localhost:5000/api/user/transaccion \
  -H "Authorization: Bearer tu_token_aqui" \
  -H "Content-Type: application/json" \
  -d '{
    "tipo": "compra",
    "monto": 25.00,
    "descripcion": "Compra en tienda online"
  }'
```

**Respuesta:**
```json
{
  "mensaje": "Transacción realizada exitosamente",
  "nuevoSaldo": 125.50,
  "nuevosMagys": 12,
  "magysGanados": 2
}
```

### Obtener Historial de Transacciones

```bash
curl http://localhost:5000/api/user/transacciones \
  -H "Authorization: Bearer tu_token_aqui"
```

**Respuesta:**
```json
{
  "transacciones": [
    {
      "id": 1,
      "tipo": "compra",
      "monto": 25.00,
      "magysGanados": 2,
      "descripcion": "Compra en tienda online",
      "fechaTransaccion": "2024-11-12T10:35:00Z"
    },
    {
      "id": 2,
      "tipo": "ingreso",
      "monto": 50.00,
      "magysGanados": 0,
      "descripcion": "Ingreso de cliente",
      "fechaTransaccion": "2024-11-12T10:30:00Z"
    }
  ]
}
```

## 💬 Chat con IA

### Enviar Mensaje a Magdy

```bash
curl -X POST http://localhost:5000/api/chat/mensaje \
  -H "Authorization: Bearer tu_token_aqui" \
  -H "Content-Type: application/json" \
  -d '{
    "mensaje": "¿Cuál es mi saldo?"
  }'
```

**Respuesta:**
```json
{
  "userMessage": "¿Cuál es mi saldo?",
  "aiResponse": "Puedes ver tu saldo actual en el panel principal. Para consultar tus transacciones, dirígete a tu perfil.",
  "timestamp": "2024-11-12T10:45:00Z"
}
```

### Ejemplos de Preguntas para Magdy

```
Preguntas sobre saldo:
- "¿Cuál es mi saldo?"
- "¿Cuánto dinero tengo?"
- "¿Cuál es mi balance?"

Preguntas sobre Magys:
- "¿Qué son los Magys?"
- "¿Cómo gano Magys?"
- "¿Cuál es mi saldo de puntos?"

Preguntas sobre transacciones:
- "¿Cómo hago una transferencia?"
- "¿Cómo puedo hacer un pago?"
- "¿Cómo realizo una compra?"

Saludos:
- "Hola"
- "Buenos días"
- "¿Qué tal?"

Despedidas:
- "Adiós"
- "Hasta luego"
- "Bye"
```

### Obtener Historial de Chat

```bash
curl "http://localhost:5000/api/chat/historial?limit=10" \
  -H "Authorization: Bearer tu_token_aqui"
```

**Respuesta:**
```json
{
  "historial": [
    {
      "id": 1,
      "mensaje": "Hola",
      "respuesta": "¡Hola! Bienvenido a Magdy. ¿Cómo puedo ayudarte hoy?",
      "fechaMensaje": "2024-11-12T10:45:00Z"
    },
    {
      "id": 2,
      "mensaje": "¿Cuál es mi saldo?",
      "respuesta": "Puedes ver tu saldo actual en el panel principal...",
      "fechaMensaje": "2024-11-12T10:46:00Z"
    }
  ]
}
```

## 🔄 Flujo de Uso Típico

### Escenario: Usuario nuevo realizando su primer ciclo

```bash
# 1. Registrarse
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "María García",
    "email": "maria@example.com",
    "password": "secure123"
  }'

# Guardar el token de la respuesta:
# TOKEN=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# 2. Agregar saldo inicial
curl -X POST http://localhost:5000/api/user/agregar-saldo \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"monto": 100.00}'

# Respuesta: nuevoSaldo = 100.00

# 3. Realizar compra (gana 10 Magys)
curl -X POST http://localhost:5000/api/user/transaccion \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"tipo": "compra", "monto": 100.00}'

# Respuesta: 
# - nuevoSaldo = 0.00
# - nuevosMagys = 10
# - magysGanados = 10

# 4. Consultar datos actualizados
curl http://localhost:5000/api/user/datos \
  -H "Authorization: Bearer $TOKEN"

# Respuesta: saldo = 0.00, magys = 10

# 5. Ver historial
curl http://localhost:5000/api/user/transacciones \
  -H "Authorization: Bearer $TOKEN"

# 6. Chatear con Magdy
curl -X POST http://localhost:5000/api/chat/mensaje \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"mensaje": "¿Cuántos Magys tengo?"}'
```

## 🧪 Testing en Frontend

### Componente Login (Test)

```vue
<!-- Prueba el formulario de login -->
<template>
  <div>
    <h2>Test Login</h2>
    <input v-model="email" type="email" placeholder="email@test.com" />
    <input v-model="password" type="password" placeholder="password" />
    <button @click="testLogin">Probar Login</button>
  </div>
</template>

<script>
import apiClient from '@/api/api'

export default {
  data() {
    return {
      email: 'test@example.com',
      password: 'password123'
    }
  },
  methods: {
    async testLogin() {
      try {
        const response = await apiClient.post('/auth/login', {
          email: this.email,
          password: this.password
        })
        console.log('Login exitoso:', response.data)
      } catch (error) {
        console.error('Error:', error.response.data)
      }
    }
  }
}
</script>
```

## 📊 Cálculo de Magys

```javascript
// Fórmula: Magys ganados = Math.floor(monto / 10)

Ejemplos:
- $1 a $9 gastados = 0 Magys
- $10 gastados = 1 Magys
- $25 gastados = 2 Magys
- $50 gastados = 5 Magys
- $100 gastados = 10 Magys
- $150 gastados = 15 Magys
- $999 gastados = 99 Magys
- $1000 gastados = 100 Magys
```

## 🚨 Manejo de Errores

### Error: Email duplicado

```json
{
  "error": "El correo ya está registrado"
}
```

### Error: Contraseña incorrecta

```json
{
  "error": "Correo o contraseña inválidos"
}
```

### Error: Saldo insuficiente

```json
{
  "error": "Saldo insuficiente"
}
```

### Error: Token inválido

```json
{
  "error": "Token inválido"
}
```

### Error: Token no proporcionado

```json
{
  "error": "Token no proporcionado"
}
```

---

**Más información:** Consulta los archivos README.md en el proyecto
