import { Router } from "express";
import {
  listarJuegos,
  obtenerJuego,
  crearJuego,
  actualizarJuego,
  eliminarJuego
} from "../controllers/juegos.controller.js";
import { validarJuego } from "../middleware/validarJuego.js";
import { comprobarApiKey } from "../middleware/apiKey.js";

const router = Router();

router.get("/", listarJuegos);
router.get("/:id", obtenerJuego);

router.post("/", comprobarApiKey, validarJuego, crearJuego);
router.patch("/:id", comprobarApiKey, actualizarJuego);
router.delete("/:id", comprobarApiKey, eliminarJuego);

export default router;
