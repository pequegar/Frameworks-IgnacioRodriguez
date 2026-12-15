# Gestor de videojuegos

Aplicación web para mantener una lista de videojuegos. Incluye una API REST con Express, Prisma y SQLite, además de una interfaz React con Vite.

## Estructura

- `backend/`: API y base de datos SQLite.
- `frontend/`: interfaz React.

## Desarrollo local

Requisitos: Node.js 22.18 o posterior.

En `backend/`, copia `.env.example` como `.env`, establece una `API_KEY` local y ejecuta:

```bash
npm ci
npx prisma generate --config prisma7.config.ts
npx prisma migrate deploy --config prisma7.config.ts
npm run dev
```

La API estará en `http://localhost:3000`.

En `frontend/`, copia `.env.example` como `.env` y ejecuta:

```bash
npm ci
npm run dev
```

La interfaz estará en `http://localhost:5173`.

## Variables de entorno

Consulta `backend/.env.example` y `frontend/.env.example`. No subas los archivos `.env` ni claves reales al repositorio.

## Despliegue

Las URL públicas del Frontend y el Backend se añadirán al finalizar el ejercicio. El Backend gratuito usa almacenamiento efímero; SQLite no conserva los cambios tras reinicios o nuevos despliegues.
