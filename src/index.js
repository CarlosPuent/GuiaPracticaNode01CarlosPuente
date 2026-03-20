import express from "express";
import dotenv from "dotenv";
import usersRouter from "./routes/users.js";
import { pool } from "./db.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/users", usersRouter);

app.get("/", (req, res) => {
  res.json({ message: "API de usuarios funcionando correctamente" });
});

const initializeDatabase = async () => {
  try {
    const __dirname = path.dirname(fileURLToPath(import.meta.url));
    const sqlFilePath = path.join(__dirname, "sql", "init.sql");

    const sqlScript = fs.readFileSync(sqlFilePath, "utf8");

    await pool.query(sqlScript);
    console.log("Base de datos inicializada correctamente");
  } catch (error) {
    console.error("Error al inicializar la base de datos:", error);
  }
};

app.listen(PORT, async () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
  await initializeDatabase();
});
