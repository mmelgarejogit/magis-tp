# 🚀 Quick Start - Magys App

## ⚡ Inicio Rápido (5 minutos)

### Prerequisitos
- Node.js v14+ instalado
- SQL Server corriendo en localhost
- Terminal/PowerShell abierta en la carpeta del proyecto

### Terminal 1: Backend

```powershell
# Navegar a backend
cd backend

# Instalar dependencias
npm install

# Crear archivo .env (Windows PowerShell)
Copy-Item .env.example .env

# ⚠️ IMPORTANTE: Editar .env con tus credenciales SQL Server
notepad .env

# Iniciar servidor
npm run dev
```

**Deberías ver:**
```
✓ Conectado a SQL Server
✓ Base de datos inicializada correctamente
✓ Respuestas de IA inicializadas
✓ Servidor ejecutándose en puerto 5000
✓ Acceso: http://localhost:5000
```

### Terminal 2: Frontend

```powershell
# Navegar a frontend (en otra terminal)
cd frontend

# Instalar dependencias
npm install

# Iniciar desarrollo
npm run dev
```

**Deberías ver:**
```
  ➜  Local:   http://localhost:3000/
```

### Terminal 3: Browser

Abre: **http://localhost:3000**

---

## 📋 Flujo de Uso

1. **Registrarse**
   - Nombre: Tu nombre
   - Email: tumail@test.com
   - Contraseña: tu_password (min 6 caracteres)

2. **Agregar Saldo**
   - Click "➕ Agregar Saldo"
   - Ingresa 100
   - Click "Agregar"

3. **Realizar Compra**
   - Click "🛒 Realizar Transacción"
   - Tipo: Compra
   - Monto: 50
   - Click "Procesar"
   - ✅ Ganarás 5 Magys

4. **Chatear**
   - Click "Chat con Magdy"
   - Escribe: "¿Cuál es mi saldo?"
   - Presiona Enter

---

## 🔧 Configuración SQL Server

**Archivo: backend/.env**

```env
PORT=5000
MSSQL_SERVER=localhost        # O tu servidor
MSSQL_DATABASE=magis_db       # Se crea automáticamente
MSSQL_USER=sa                 # Tu usuario
MSSQL_PASSWORD=TuPassword123  # Tu contraseña
JWT_SECRET=cualquierclave123
NODE_ENV=development
```

---

## 📊 Datos de Prueba

| Campo | Valor |
|-------|-------|
| Email | test@example.com |
| Contraseña | password123 |
| Nombre | Usuario Test |

---

## 🛠️ Troubleshooting Rápido

### Error: Cannot find module 'express'
```bash
npm install
```

### Error: Connection timeout
```
- Verifica SQL Server esté corriendo
- Comprueba credenciales en .env
```

### Error: EADDRINUSE :::5000
```bash
# Cambia PORT en .env a otro puerto
PORT=5001
```

### Error: No DATABASE exists
```
Se crea automáticamente en primer inicio
Si no se crea, verifica permisos SQL Server
```

---

## 📱 URLs Principales

| Servicio | URL |
|----------|-----|
| Frontend | http://localhost:3000 |
| Backend | http://localhost:5000 |
| Backend Health Check | http://localhost:5000/api/health |

---

## 🎯 Primeras Pruebas

### Test 1: Registro
```
1. Abre http://localhost:3000
2. Click "Regístrate aquí"
3. Completa formulario
4. Deberías ser redirigido al panel
```

### Test 2: Transacción
```
1. En el panel, click "Agregar Saldo"
2. Ingresa monto y haz click
3. Verifica que el saldo se incrementó
4. Click "Realizar Transacción"
5. Verifica que Magys se incrementaron
```

### Test 3: Chat
```
1. Click "Chat con Magdy"
2. Escribe un saludo: "Hola"
3. Magdy debería responder
4. Pregunta: "¿Cuál es mi saldo?"
```

---

## 📝 Logs Útiles

### Backend
```bash
# Ver logs detallados
npm run dev 2>&1 | Tee-Object -FilePath logs.txt

# En otra terminal, monitorear logs
Get-Content logs.txt -Wait
```

### Frontend
```bash
# Abrir consola del navegador: F12
# Ver errores en pestaña "Console"
```

---

## 🔄 Flujo Típico de Desarrollo

```
1. Modifica código
   ↓
2. Backend: npm run dev (con nodemon, se recarga automático)
   Frontend: npm run dev (se recarga automático)
   ↓
3. Abre DevTools (F12)
   ↓
4. Prueba la funcionalidad
   ↓
5. Revisa logs en terminal
```

---

## 📚 Documentación

- **SETUP.md** - Instalación detallada
- **README.md** - Documentación completa
- **EJEMPLOS.md** - Ejemplos de API
- **ESTRUCTURA.md** - Estructura del proyecto
- **backend/README.md** - Docs backend
- **frontend/README.md** - Docs frontend

---

## ⏹️ Detener Servidores

```bash
# Terminal Backend: Ctrl + C
# Terminal Frontend: Ctrl + C
```

---

## 🎉 ¡Listo!

Tu aplicación Magys está corriendo. 

**Próximos pasos:**
1. Explora todas las funciones
2. Lee la documentación completa
3. Personaliza según necesites
4. ¡Diviértete desarrollando! 🚀

---

**Para ayuda más detallada, ver SETUP.md**
