import prisma from "../lib/prisma.js";

// El modelo de schema.prisma se llama "Videojuego", así que Prisma
// lo expone como prisma.videojuego (primera letra en minúscula).

export async function listarJuegos(req, res) {
  try {
    const juegos = await prisma.videojuego.findMany({
      orderBy: { id: "asc" }
    });

    res.json(juegos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "No se pudieron obtener los juegos" });
  }
}

export async function obtenerJuego(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id)) {
      return res.status(400).json({ error: "El id debe ser un número entero" });
    }

    const juego = await prisma.videojuego.findUnique({
      where: { id }
    });

    if (!juego) {
      return res.status(404).json({ error: "Juego no encontrado" });
    }

    res.json(juego);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "No se pudo obtener el juego" });
  }
}

export async function crearJuego(req, res) {
  try {
    // Los datos ya vienen comprobados por el middleware validarJuego
    const { nombre, resumen, plataforma, horasJugables } = req.body;

    const juego = await prisma.videojuego.create({
      data: {
        nombre: nombre.trim(),
        resumen: typeof resumen === "string" && resumen.trim() ? resumen.trim() : null,
        plataforma: plataforma.trim(),
        horasJugables
      }
    });

    res.status(201).json(juego);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "No se pudo crear el juego" });
  }
}

export async function actualizarJuego(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id)) {
      return res.status(400).json({ error: "El id debe ser un número entero" });
    }

    const existente = await prisma.videojuego.findUnique({
      where: { id }
    });

    if (!existente) {
      return res.status(404).json({ error: "Juego no encontrado" });
    }

    const { nombre, resumen, plataforma, horasJugables, completado } = req.body ?? {};

    const datos = {};

    if (nombre !== undefined) {
      if (typeof nombre !== "string" || nombre.trim().length < 3) {
        return res.status(400).json({
          error: "El nombre debe tener al menos 3 caracteres"
        });
      }
      datos.nombre = nombre.trim();
    }

    if (resumen !== undefined) {
      datos.resumen =
        typeof resumen === "string" && resumen.trim()
          ? resumen.trim()
          : null;
    }

    if (plataforma !== undefined) {
      if (typeof plataforma !== "string" || plataforma.trim().length === 0) {
        return res.status(400).json({
          error: "La plataforma no puede estar vacía"
        });
      }
      datos.plataforma = plataforma.trim();
    }

    if (horasJugables !== undefined) {
      if (!Number.isInteger(horasJugables) || horasJugables < 0) {
        return res.status(400).json({
          error: "Las horas jugables deben ser un número entero mayor o igual que 0"
        });
      }
      datos.horasJugables = horasJugables;
    }

    if (completado !== undefined) {
      if (typeof completado !== "boolean") {
        return res.status(400).json({
          error: "completado debe ser true o false"
        });
      }
      datos.completado = completado;
    }

    if (Object.keys(datos).length === 0) {
      return res.status(400).json({
        error: "No se ha enviado ningún campo válido para modificar"
      });
    }

    const juego = await prisma.videojuego.update({
      where: { id },
      data: datos
    });

    res.json(juego);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "No se pudo actualizar el juego" });
  }
}

export async function eliminarJuego(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id)) {
      return res.status(400).json({ error: "El id debe ser un número entero" });
    }

    const existente = await prisma.videojuego.findUnique({
      where: { id }
    });

    if (!existente) {
      return res.status(404).json({ error: "Juego no encontrado" });
    }

    await prisma.videojuego.delete({
      where: { id }
    });

    res.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "No se pudo eliminar el juego" });
  }
}
