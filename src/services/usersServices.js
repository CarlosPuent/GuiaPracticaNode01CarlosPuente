import { pool } from "../db.js";

export const getAllUsers = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM doc.usuarios WHERE activo = $1",
      ["A"],
    );
    res.json(result.rows);
  } catch (error) {
    console.error("Error al obtener usuarios:", error);
    res.status(500).json({ error: "Error al obtener usuarios" });
  }
};

export const getUserByEmail = async (req, res) => {
  try {
    const { email } = req.params;
    const result = await pool.query(
      "SELECT * FROM doc.usuarios WHERE email = $1",
      [email],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error al buscar usuario por email:", error);
    res.status(500).json({ error: "Error al buscar usuario por email" });
  }
};

export const getUsersByNombre = async (req, res) => {
  try {
    const { nombre } = req.params;
    const result = await pool.query(
      "SELECT * FROM doc.usuarios WHERE nombre ILIKE $1",
      [`%${nombre}%`],
    );
    res.json(result.rows);
  } catch (error) {
    console.error("Error al buscar usuarios por nombre:", error);
    res.status(500).json({ error: "Error al buscar usuarios por nombre" });
  }
};

export const postCrearUsuario = async (req, res) => {
  try {
    const {
      nombre,
      documento,
      carnet,
      email,
      contrasenia,
      bloqueado,
      ultimo_login,
      activo,
    } = req.body;

    const query = `
      INSERT INTO doc.usuarios (
        nombre, documento, carnet, email, contrasenia, 
        bloqueado, ultimo_login, activo
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) 
      RETURNING *
    `;

    const values = [
      nombre,
      documento,
      carnet,
      email,
      contrasenia,
      bloqueado || "N",
      ultimo_login || null,
      activo || "A",
    ];

    const result = await pool.query(query, values);
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Error al crear usuario:", error);
    res.status(500).json({ error: "Error al crear usuario" });
  }
};

export const actualizarUsuario = async (req, res) => {
  try {
    const { id_usuario } = req.params;
    const {
      nombre,
      documento,
      carnet,
      email,
      contrasenia,
      bloqueado,
      ultimo_login,
      activo,
    } = req.body;

    const checkUser = await pool.query(
      "SELECT * FROM doc.usuarios WHERE id_usuario = $1",
      [id_usuario],
    );

    if (checkUser.rows.length === 0) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    const query = `
      UPDATE doc.usuarios SET
        nombre = $1,
        documento = $2,
        carnet = $3,
        email = $4,
        contrasenia = $5,
        bloqueado = $6,
        ultimo_login = $7,
        activo = $8
      WHERE id_usuario = $9
      RETURNING *
    `;

    const values = [
      nombre,
      documento,
      carnet,
      email,
      contrasenia,
      bloqueado,
      ultimo_login,
      activo,
      id_usuario,
    ];

    const result = await pool.query(query, values);
    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error al actualizar usuario:", error);
    res.status(500).json({ error: "Error al actualizar usuario" });
  }
};

export const deleteUsuario = async (req, res) => {
  try {
    const { id_usuario } = req.params;

    const checkUser = await pool.query(
      "SELECT * FROM doc.usuarios WHERE id_usuario = $1",
      [id_usuario],
    );

    if (checkUser.rows.length === 0) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    const result = await pool.query(
      "UPDATE doc.usuarios SET activo = $1 WHERE id_usuario = $2 RETURNING *",
      ["I", id_usuario],
    );

    res.json({
      message: "Usuario eliminado correctamente",
      usuario: result.rows[0],
    });
  } catch (error) {
    console.error("Error al eliminar usuario:", error);
    res.status(500).json({ error: "Error al eliminar usuario" });
  }
};
