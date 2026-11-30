import { useState } from "react";

function JuegoForm({ onCrear }) {
  const [nombre, setNombre] = useState("");
  const [resumen, setResumen] = useState("");
  const [plataforma, setPlataforma] = useState("");
  const [horasJugables, setHorasJugables] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function manejarSubmit(evento) {
    evento.preventDefault();
    setEnviando(true);
    // Los nombres de las propiedades deben coincidir con los del backend (schema.prisma)
    const creado = await onCrear({
      nombre: nombre.trim(),
      resumen,
      plataforma: plataforma.trim(),
      horasJugables: Number(horasJugables),
    });
    setEnviando(false);
    if (creado) {
      setNombre("");
      setResumen("");
      setPlataforma("");
      setHorasJugables("");
    }
  }

  return (
    <form onSubmit={manejarSubmit}>
      <h2>Nuevo juego</h2>
      <label>
        Nombre
        <input
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
          minLength={3}
        />
      </label>
      <label>
        Resumen
        <textarea
          value={resumen}
          onChange={(e) => setResumen(e.target.value)}
        />
      </label>
      <label>
        Plataforma
        <input
          value={plataforma}
          onChange={(e) => setPlataforma(e.target.value)}
          placeholder="PC, PS5, Switch..."
          required
        />
      </label>
      <label>
        Horas jugables
        <input
          type="number"
          min={0}
          step={1}
          value={horasJugables}
          onChange={(e) => setHorasJugables(e.target.value)}
          required
        />
      </label>
      <button type="submit" disabled={enviando}>
        {enviando ? "Creando..." : "Crear juego"}
      </button>
    </form>
  );
}

export default JuegoForm;
