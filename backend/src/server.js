import express from "express";
import dotenv from "dotenv";
import cors from "cors"; // 👈 importar
import conectarDB from "./config/db.js";
import usuarioRoutes from "./routes/usuarioRoutes.js";

dotenv.config();

const app = express();

// conectar a MongoDB
conectarDB();

// 👇 AQUÍ VA CORS
app.use(cors({
  origin: "http://localhost:4200"
}));

// otros middlewares
app.use(express.json());

// rutas
app.use("/api/usuarios", usuarioRoutes);

// puerto
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});