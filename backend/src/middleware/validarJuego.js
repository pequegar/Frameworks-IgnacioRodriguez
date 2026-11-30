// Valida los datos al crear un juego.
// plataforma y horasJugables son obligatorios en schema.prisma (no admiten null).
export function validarJuego(req, res, next) {
  const { nombre, plataforma, horasJugables } = req.body ?? {};

  if (typeof nombre !== "string" || nombre.trim().length < 3) {
    return res.status(400).json({
      error: "El nombre es obligatorio y debe tener al menos 3 caracteres"
    });
  }

  if (typeof plataforma !== "string" || plataforma.trim().length === 0) {
    return res.status(400).json({
      error: "La plataforma es obligatoria"
    });
  }

  if (!Number.isInteger(horasJugables) || horasJugables < 0) {
    return res.status(400).json({
      error: "Las horas jugables deben ser un número entero mayor o igual que 0"
    });
  }

  next();
}
