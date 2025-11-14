# 🚀 Guía de Instalación Rápida - Magys App

## Prerrequisitos

1. **Node.js** (v14 o superior) - Descarga en https://nodejs.org/
2. **SQL Server** (2019 o superior) - Con una instancia local
3. **Git** (opcional)

## Paso 1: Configurar la Base de Datos SQL Server

### Opción A: Usando SQL Server Management Studio (SSMS)

1. Abre SSMS
2. Conecta al servidor local
3. El backend creará automáticamente la base de datos `magis_db` en la primera ejecución

### Opción B: Crear base de datos manualmente

```sql
CREATE DATABASE magis_db;
GO
USE magis_db;
GO
```

## Paso 2: Configurar el Backend

```bash
# Navega a la carpeta backend
cd backend

# Instala las dependencias
npm install

# Crea el archivo .env
# En Windows (PowerShell):
Copy-Item .env.example .env

# Edita el archivo .env con tus credenciales de SQL Server
# Abre el archivo y modifica:
# - MSSQL_SERVER: localhost (o tu servidor)
# - MSSQL_USER: sa (o tu usuario)
# - MSSQL_PASSWORD: tu contraseña

# Inicia el servidor en modo desarrollo
npm run dev
```

Deberías ver algo como:
```
✓ Conectado a SQL Server
✓ Base de datos inicializada correctamente
✓ Respuestas de IA inicializadas
✓ Servidor ejecutándose en puerto 5000
✓ Acceso: http://localhost:5000
```

## Paso 3: Configurar el Frontend

En otra terminal:

```bash
# Navega a la carpeta frontend
cd frontend

# Instala las dependencias
npm install

# Inicia el servidor de desarrollo
npm run dev
```

Deberías ver:
```
VITE v4.x.x ready in xxx ms

➜  Local:   http://localhost:3000/
```

## Paso 4: Acceder a la Aplicación

Abre tu navegador en **http://localhost:3000**

## Primeros Pasos en la Aplicación

### 1. Registrarse
- Haz clic en "Regístrate aquí"
- Completa el formulario con:
  - Nombre
  - Email
  - Contraseña (mín. 6 caracteres)
- Haz clic en "Registrarse"

### 2. Iniciar Sesión
- Usa el email y contraseña registrados
- Serás redirigido al panel

### 3. Explorar el Panel
- **Saldo**: Visualiza tu saldo actual
- **Magys**: Visualiza tus puntos de fidelidad
- **Agregar Saldo**: Simula un ingreso de dinero
- **Realizar Transacción**: Simula una compra/pago y gana Magys
- **Historial**: Ve todas tus transacciones

### 4. Chatear con Magdy
- Ve a la sección "Chat con Magdy"
- Escribe preguntas sobre:
  - Tu saldo
  - Magys
  - Transacciones
  - O simplemente ¡saluda!

## 🔧 Troubleshooting

### Error: Cannot connect to SQL Server
```
Solución:
1. Verifica que SQL Server está corriendo
2. Comprueba el nombre del servidor en .env
3. Verifica usuario y contraseña
```

### Error: Port 5000 already in use
```
Solución: 
- Cambia PORT en .env a otro puerto (ej: 5001)
- O mata el proceso que usa puerto 5000
```

### Error: Port 3000 already in use
```
Solución:
- Cambia el puerto en frontend/vite.config.js
```

### Error: CORS origin not allowed
```
Solución:
- Verifica que frontend está en http://localhost:3000
- Verifica que backend está en http://localhost:5000
- Comprueba la configuración CORS en backend/src/server.js
```

## 📊 Variables de Entorno (.env)

```env
# Backend (.env)
PORT=5000
MSSQL_SERVER=localhost          # Tu servidor SQL
MSSQL_DATABASE=magis_db         # Nombre de la BD (se crea automáticamente)
MSSQL_USER=sa                   # Tu usuario SQL
MSSQL_PASSWORD=TuPassword123    # Tu contraseña SQL
JWT_SECRET=my_secret_key_12345  # Clave para tokens JWT
NODE_ENV=development
```

## 🗄️ Datos de Prueba

Después de registrarte:

1. **Agregar Saldo**: Click en "Agregar Saldo" → Ingresa 100 → Haz click en "Agregar"
2. **Realizar Transacción**: Click en "Realizar Transacción" → Tipo: Compra → Monto: 50 → Haz click en "Procesar"
   - Tu saldo bajará de 100 a 50
   - Ganarás 5 Magys (50 ÷ 10)

## 💡 Comandos Útiles

### Backend

```bash
# Modo desarrollo (con auto-reload)
npm run dev

# Modo producción
npm start

# Ver logs detallados
npm run dev 2>&1 | tee app.log
```

### Frontend

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Previsualizar build
npm run preview
```

## 🔐 Notas de Seguridad

⚠️ **Para Desarrollo Solamente:**
- Las contraseñas en .env son ejemplos
- JWT_SECRET debe ser una clave fuerte
- No subas .env a Git
- Cambia estas claves antes de ir a producción

## 🎯 Próximos Pasos

1. **Explorar la aplicación**: Prueba todas las funciones
2. **Modificar respuestas de IA**: Edita `/backend/src/config/initDB.js`
3. **Personalizar estilos**: Edita los archivos `.vue` en `/frontend/src/views/`
4. **Agregar más funciones**: Extiende controllers y rutas

## 📞 Soporte

Si tienes problemas:
1. Revisa los logs del backend: `npm run dev`
2. Abre la consola del navegador (F12) para errores de frontend
3. Verifica que backend y frontend están corriendo en puertos diferentes

---

**¡Listo!** Tu aplicación Magys debería estar funcionando. 🎉

Para más detalles técnicos, consulta `README.md` en la raíz del proyecto.
