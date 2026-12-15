import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.videojuego.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      nombre: "Juego de ejemplo",
      resumen: "Creado por la semilla al arrancar",
      plataforma: "PC",
      horasJugables: 10,
      completado: false,
    },
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
