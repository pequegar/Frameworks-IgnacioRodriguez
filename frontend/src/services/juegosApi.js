const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:3000";
const API_URL = `${API_BASE}/api/juegos`;

 
function obtenerApiKey() {
  return sessionStorage.getItem("apiKey") ?? "";
}
 
async function peticion(url, opciones, mensajeError) {
  let respuesta;
  try {
    respuesta = await fetch(url, opciones);
  } catch {
    // fetch solo lanza error si no hay conexión, CORS, servidor apagado...
    throw new Error(
      "No se puede conectar con el servidor. ¿Está arrancado el Backend?"
    );
  }
  if (!respuesta.ok) {
    // fetch NO lanza error con 4xx/5xx: lo detectamos nosotros
    const cuerpo = await respuesta.json().catch(() => ({}));
    throw new Error(
      cuerpo.error ?? `${mensajeError} (código ${respuesta.status})`
    );
  }
  const texto = await respuesta.text();
  return texto ? JSON.parse(texto) : null;
}
 
function cabecerasProtegidas() {
  return { "Content-Type": "application/json", "x-api-key": obtenerApiKey() };
}
 
export function obtenerJuegos() {
  return peticion(API_URL, undefined, "No se pudieron cargar los juegos");
}
 
export function crearJuego(datos) {
  return peticion(
    API_URL,
    {
      method: "POST",
      headers: cabecerasProtegidas(),
      body: JSON.stringify(datos),
    },
    "No se pudo crear el juego"
  );
}
 
export function modificarJuego(id, cambios) {
  return peticion(
    `${API_URL}/${id}`,
    {
      method: "PATCH",
      headers: cabecerasProtegidas(),
      body: JSON.stringify(cambios),
    },
    "No se pudo modificar el juego"
  );
}
 
export function eliminarJuego(id) {
  return peticion(
    `${API_URL}/${id}`,
    { method: "DELETE", headers: { "x-api-key": obtenerApiKey() } },
    "No se pudo eliminar el juego"
  );
}
