-- CreateTable
CREATE TABLE "Videojuego" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "resumen" TEXT,
    "plataforma" TEXT NOT NULL,
    "horasJugables" INTEGER NOT NULL,
    "completado" BOOLEAN NOT NULL DEFAULT false
);
