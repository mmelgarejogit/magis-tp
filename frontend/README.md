# Magys App - Frontend

Frontend de la aplicación Magys desarrollado con Vue.js 3

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## Build para producción

```bash
npm run build
```

## Estructura del Proyecto

```
src/
├── api/           # Cliente de API
├── components/    # Componentes reutilizables
├── router/        # Configuración de Vue Router
├── views/         # Páginas principales
│   ├── Login.vue
│   ├── Register.vue
│   ├── Dashboard.vue
│   └── Chat.vue
├── App.vue        # Componente raíz
└── main.js        # Punto de entrada
```

## Características

- ✅ Registro e inicio de sesión
- ✅ Panel de usuario con saldo y Magys
- ✅ Gestión de transacciones
- ✅ Historial de transacciones
- ✅ Chat con IA (Magdy)
- ✅ Autenticación con JWT
