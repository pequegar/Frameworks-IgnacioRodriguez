function JuegoItem({ juego, onCambiarEstado, onEliminar }) {
  return (
    <article>
      <h3>{juego.nombre}</h3>
      {juego.resumen && <p>{juego.resumen}</p>}
      <p>
        Plataforma: {juego.plataforma} · {juego.horasJugables} h
      </p>
      <p>Estado: {juego.completado ? "Completado" : "Pendiente"}</p>
      <button onClick={() => onCambiarEstado(juego)}>
        {juego.completado ? "Reabrir" : "Completar"}
      </button>
      <button onClick={() => onEliminar(juego.id)}>Eliminar</button>
    </article>
  );
}

export default JuegoItem;
