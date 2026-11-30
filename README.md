# Gestor de juegos

Aplicación web para gestionar una lista de videojuegos: se pueden crear, marcar como completados (o reabrir) y eliminar. Frontend en React + Vite, backend en Express con Prisma y SQLite.

## Cómo arrancarlo

Requisitos: Node 22.18 o superior.

### Backend

```bash
cd backend
npm install
cp .env.example .env      # y escribe tu clave real en API_KEY
npx prisma migrate deploy --config prisma7.config.ts
npm run dev
```

La API queda en http://localhost:3000/api/juegos.

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

La aplicación queda en http://localhost:5173.

Para probar la versión de producción: `npm run build` y después `npm run preview` (http://localhost:4173).
