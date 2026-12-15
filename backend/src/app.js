import express from "express";
import cors from "cors";
import juegosRouter from "./routes/juegos.routes.js";
import { logger } from "./middleware/logger.js";

const app = express();
const origenes = process.env.FRONTEND_URL
  ? process.env.FRONTEND_URL.split(",").map((origen) => origen.trim())
  : ["http://localhost:5173", "http://localhost:4173"];

app.use(cors({ origin: origenes }));
app.use(express.json());
app.use(logger);

app.get("/", (req, res) => {
  res.json({ estado: "ok", servicio: "api-juegos" });
});

app.use("/api/juegos", juegosRouter);

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({
    error:
      process.env.NODE_ENV === "production"
        ? "Error interno del servidor"
        : error.message,
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor escuchando en el puerto ${PORT}`));
