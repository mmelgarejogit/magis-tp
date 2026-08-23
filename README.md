# Magdy — billetera con puntos de fidelidad

Aplicación web full-stack: registro y login con JWT, billetera con saldo y
movimientos, un programa de puntos ("Magys") que se acredita con cada consumo, y
un asistente de consultas basado en reglas.

**Stack:** Node.js · Express · SQL Server · Vue 3 · Vite · Docker Compose

---

## Cómo levantarlo

Requiere Docker. Levanta SQL Server, el backend y el frontend:

```bash
cp .env.example .env
# completar JWT_SECRET:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

docker compose up --build
```

- Frontend: http://localhost:3000
- API: http://localhost:5000/api/health

El esquema de base de datos se crea solo al arrancar el backend; no hay pasos
de migración manuales.

### Sin Docker

```bash
cd backend
cp .env.example .env    # completar credenciales de SQL Server y JWT_SECRET
npm install
npm start
```

### Tests

```bash
cd backend && npm test
```

Usan el runner nativo de Node (`node:test`), sin dependencias de testing.

---

## Arquitectura

El backend está separado en capas, cada una con una sola responsabilidad:

```
routes/        validación de entrada y montaje de middlewares
controllers/   traducen HTTP ↔ dominio; no contienen SQL
services/      reglas de negocio (billetera, motor de respuestas)
repositories/  único lugar donde se escriben consultas SQL
config/        configuración validada al arrancar
db/            esquema y datos iniciales
```

Dos decisiones que vale la pena explicar:

**`app.js` está separado de `server.js`.** El primero construye la aplicación
Express y la devuelve; el segundo conecta la base, carga el motor y abre el
puerto. Separarlos permite instanciar la app en un test sin levantar un
servidor real.

**Los repositorios reciben la transacción SQL por parámetro.** Así el servicio
de billetera decide el alcance de la transacción y el repositorio no necesita
saber si lo llamaron dentro de una o no.

---

## Decisiones técnicas

### Por qué un motor de reglas y no un modelo de lenguaje

El asistente responde consultas sobre saldo, Magys y transacciones: un dominio
cerrado, con una decena de intenciones posibles y respuestas que deben ser
siempre idénticas.

Un motor de reglas resuelve eso con coincidencia de palabras clave contra una
tabla de la base. La ventaja no es el ahorro: es que la respuesta es
determinista, no hay latencia de red, no hay dependencia de un proveedor
externo, y agregar una respuesta nueva es un `INSERT`, no un despliegue.

Un LLM aportaría tolerancia a la redacción libre, que es real pero no
justificaba el costo ni la variabilidad para este alcance.

Las limitaciones del enfoque están documentadas y son medibles:
`docs/muestras-conversacion.csv` es un volcado de conversaciones reales de
prueba donde se ve que *"quiero realizar un pago"* caía en la respuesta por
defecto, porque la regla contemplaba `pagar` pero no `pago`. Los casos que
fallaron ahí son hoy tests en `backend/tests/ruleEngine.test.js`.

### El manejo de saldo es atómico

Mover saldo es la operación crítica del sistema. Se resuelve con un `UPDATE`
que opera sobre el valor de la fila y lleva la condición en el `WHERE`:

```sql
UPDATE Users
SET saldo = saldo - @monto, magys = magys + @magys
OUTPUT INSERTED.saldo, INSERTED.magys
WHERE id = @id AND saldo >= @monto
```

El movimiento y su registro en el historial ocurren dentro de una misma
transacción SQL Server: se confirman juntos o no ocurre ninguno.

### Autenticación

JWT firmado en el servidor, contraseñas con bcrypt a 12 rondas. Login y
registro devuelven el mismo mensaje ante credenciales inválidas, para no
permitir enumerar qué correos están registrados.

---

## API

Todas las rutas bajo `/api/user` y `/api/chat` requieren
`Authorization: Bearer <token>`.

| Método | Ruta | Descripción |
|---|---|---|
| `POST` | `/api/auth/register` | Alta de usuario, devuelve token |
| `POST` | `/api/auth/login` | Inicio de sesión, devuelve token |
| `GET` | `/api/user/datos` | Perfil, saldo y Magys |
| `POST` | `/api/user/transaccion` | Debita saldo y acredita Magys |
| `POST` | `/api/user/agregar-saldo` | Acredita saldo |
| `GET` | `/api/user/transacciones` | Historial de movimientos |
| `POST` | `/api/chat/mensaje` | Consulta al asistente |
| `GET` | `/api/chat/historial` | Historial de conversación |
| `GET` | `/api/health` | Estado del servicio |

---

## Estado

Proyecto personal. El asistente es un motor de reglas, no un modelo de
lenguaje: ver la sección de decisiones técnicas.

<!-- TODO: capturas de Login, Dashboard y Chat -->
