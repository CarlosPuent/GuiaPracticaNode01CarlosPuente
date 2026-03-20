import express from "express";
import {
  getAllUsers,
  getUserByEmail,
  getUsersByNombre,
  postCrearUsuario,
  actualizarUsuario,
  deleteUsuario,
} from "../services/usersServices.js";

const router = express.Router();

router.get("/", getAllUsers);

router.get("/buscarPorEmail/:email", getUserByEmail);

router.get("/buscarPorNombre/:nombre", getUsersByNombre);

router.post("/", postCrearUsuario);

router.put("/:id_usuario", actualizarUsuario);

router.delete("/:id_usuario", deleteUsuario);

export default router;
