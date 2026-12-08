# UpTask MERN · Frontend (Vercel)

Aplicación web para **administrar proyectos y tareas**, con control de usuarios. Este repositorio contiene el frontend, hecho con React y Vite, y está preparado para desplegarse en [Vercel](https://vercel.com).

El backend (API REST) está en [jsersan/mern_back_vercel](https://github.com/jsersan/mern_back_vercel).

## Funcionalidades

- Registro de usuarios con confirmación de la cuenta por email
- Inicio de sesión con email y password
- Inicio de sesión con cuenta de Google
- Recuperación de password
- Área privada para gestionar proyectos y tareas (`/proyectos`)

## Tecnologías

- [React](https://react.dev) y [Vite](https://vitejs.dev)
- [React Router](https://reactrouter.com) para la navegación
- [Tailwind CSS](https://tailwindcss.com) para los estilos
- [Axios](https://axios-http.com) para las peticiones al backend
- [`@react-oauth/google`](https://www.npmjs.com/package/@react-oauth/google) para el login con Google

## Estructura

```
├── public/            Archivos estáticos
├── src/
│   ├── components/    Componentes reutilizables (Alerta, ...)
│   ├── config/        clienteAxios.jsx (URL base de la API)
│   ├── hooks/         useAuth, useAdmin, ...
│   ├── layouts/       AuthLayout y layouts de la app
│   └── pages/         Páginas (Login, Registrar, Proyectos, ...)
├── index.html
├── vercel.json        Configuración de Vercel
├── vite.config.js
└── tailwind.config.js
```

## Instalación en local

Requisitos: [Node.js](https://nodejs.org) y el backend en marcha.

```bash
git clone https://github.com/jsersan/mern_frontend_vercel.git
cd mern_frontend_vercel
npm install
```

Crea un archivo `.env` en la raíz (ver la sección siguiente) y arranca el servidor de desarrollo:

```bash
npm run dev
```

La aplicación se abre en `http://localhost:3000`.

## Variables de entorno

Ejemplo de `.env`:

```env
VITE_BACKEND_URL=http://localhost:4000
VITE_GOOGLE_CLIENT_ID=tu_client_id.apps.googleusercontent.com
```

| Variable | Descripción |
|---|---|
| `VITE_BACKEND_URL` | URL del backend, sin barra final |
| `VITE_GOOGLE_CLIENT_ID` | ID de cliente OAuth de Google. Debe ser **exactamente el mismo** que usa el backend en `GOOGLE_CLIENT_ID` |

Vite incrusta estas variables en el momento de la compilación. Si las cambias, hay que reiniciar `npm run dev` o volver a construir y desplegar.

> **Importante:** no subas el archivo `.env` al repositorio. Añade `.env`, `node_modules` y `dist` al `.gitignore`.

## Login con Google

1. En [Google Cloud](https://console.cloud.google.com) crea un **ID de cliente OAuth de tipo "Aplicación web"**.
2. En *Orígenes autorizados de JavaScript* añade las URLs desde las que se abre la aplicación:
   - `http://localhost:3000` para desarrollo
   - la URL de producción, por ejemplo `https://tu-proyecto.vercel.app`
3. Copia el ID de cliente completo en `VITE_GOOGLE_CLIENT_ID` (frontend) y en `GOOGLE_CLIENT_ID` (backend).

Google puede tardar entre unos minutos y varias horas en aplicar los cambios de orígenes.

El botón de Google devuelve un token que el frontend envía a `POST /api/usuarios/google`. El backend lo verifica y devuelve un JWT propio, que se guarda en `localStorage` y se envía en las siguientes peticiones con la cabecera `Authorization: Bearer <token>`.

## Despliegue en Vercel

1. Sube el repositorio a GitHub.
2. En Vercel: **Add New → Project** e importa este repositorio.
3. Deja el preset **Vite**. Comando de build: `npm run build`. Carpeta de salida: `dist`.
4. En **Environment Variables** añade `VITE_BACKEND_URL` (la URL del backend desplegado) y `VITE_GOOGLE_CLIENT_ID`.
5. Despliega.

El archivo `vercel.json` reescribe todas las rutas a `index.html`. Es necesario para que React Router funcione al recargar una página como `/proyectos`; sin esa regla Vercel devolvería un 404.

Después del despliegue:

- Añade la URL de Vercel a los orígenes autorizados de Google (ver sección anterior).
- En el backend, pon esa misma URL en `FRONTEND_URL` y comprueba que está permitida en CORS. Si no, el navegador bloqueará las peticiones.

## Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Genera la versión de producción en `dist/` |

## Autor

Txema Serrano
