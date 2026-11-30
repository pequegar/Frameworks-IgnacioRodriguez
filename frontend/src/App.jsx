import { useCallback, useEffect, useState } from "react";
import JuegoItem from "./components/JuegoItem";
import JuegoForm from "./components/JuegoForm";
import {
  obtenerJuegos,
  crearJuego,
  modificarJuego,
  eliminarJuego,
} from "./services/juegosApi";

function App() {
  const [juegos, setJuegos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState("");
  const [aviso, setAviso] = useState(null); // { tipo: "ok" | "error", texto }

  const [apiKey, setApiKey] = useState(
    () => sessionStorage.getItem("apiKey") ?? ""
  );

  function mostrarAviso(tipo, texto) {
    setAviso({ tipo, texto });
  }

  function guardarApiKey() {
    sessionStorage.setItem("apiKey", apiKey);
    mostrarAviso("ok", "Clave guardada durante la sesión");
  }

  const cargarJuegos = useCallback(async () => {
    try {
      setErrorCarga("");
      setJuegos(await obtenerJuegos());
    } catch (err) {
      setErrorCarga(err.message);
    }
  }, []);

  useEffect(() => {
    cargarJuegos().finally(() => setCargando(false));
  }, [cargarJuegos]);

  function reintentar() {
    setCargando(true);
    cargarJuegos().finally(() => setCargando(false));
  }

  async function manejarCrear(datos) {
    try {
      const nuevo = await crearJuego(datos);
      setJuegos((actuales) => [...actuales, nuevo]); // copia nueva, sin push
      mostrarAviso("ok", "Juego creado");
      return true; // el formulario se vacía
    } catch (err) {
      mostrarAviso("error", err.message);
      return false; // conserva lo escrito
    }
  }

  async function manejarCambiarEstado(juego) {
    // El campo se llama "completado" en el backend, no "completada"
    const cambios = { completado: !juego.completado };
    try {
      const actualizado = await modificarJuego(juego.id, cambios);
      setJuegos((actuales) =>
        actuales.map((j) =>
          // copia nueva; si la API no devuelve el juego, aplicamos el cambio local
          j.id === juego.id ? { ...j, ...cambios, ...actualizado } : j
        )
      );
      mostrarAviso("ok", "Juego actualizado");
    } catch (err) {
      mostrarAviso("error", err.message);
    }
  }

  async function manejarEliminar(id) {
    if (!window.confirm("¿Eliminar este juego?")) return;
    try {
      await eliminarJuego(id);
      setJuegos((actuales) => actuales.filter((j) => j.id !== id));
      mostrarAviso("ok", "Juego eliminado");
    } catch (err) {
      mostrarAviso("error", err.message);
    }
  }

  return (
    <main>
      <h1>Gestor de juegos</h1>

      <section>
        <h2>Acceso a operaciones protegidas</h2>
        <input
          type="password"
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
          placeholder="API key"
        />
        <button onClick={guardarApiKey}>Guardar durante la sesión</button>
      </section>

      {aviso && (
        <p className={`aviso aviso-${aviso.tipo}`} role="status">
          {aviso.texto}
        </p>
      )}

      <JuegoForm onCrear={manejarCrear} />

      <h2>Lista de juegos</h2>
      {cargando && <p>Cargando...</p>}

      {!cargando && errorCarga && (
        <p className="aviso aviso-error" role="alert">
          {errorCarga} <button onClick={reintentar}>Reintentar</button>
        </p>
      )}

      {!cargando && !errorCarga && juegos.length === 0 && <p>No hay juegos.</p>}

      {!cargando &&
        !errorCarga &&
        juegos.map((juego) => (
          <JuegoItem
            key={juego.id}
            juego={juego}
            onCambiarEstado={manejarCambiarEstado}
            onEliminar={manejarEliminar}
          />
        ))}

      {!cargando && !errorCarga && <p>Hay {juegos.length} juegos.</p>}
    </main>
  );
}

export default App;
