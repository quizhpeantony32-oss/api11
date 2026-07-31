const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { pool } = require('../config/db');

function removePasswordHash(user) {
  if (!user) {
    return null;
  }

  const { password_hash, ...safeUser } = user;
  return safeUser;
}

async function register(req, res, next) {
  let client;

  try {
    client = await pool.connect();
    const nombre = req.body.nombre.trim();
    const email = req.body.email.trim().toLowerCase();
    const password = req.body.password;

    const existingUser = await client.query('SELECT id FROM usuarios WHERE email = $1 LIMIT 1', [email]);

    if (existingUser.rowCount > 0) {
      return res.status(409).json({
        success: false,
        message: 'El correo ya está registrado',
        errors: [],
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const result = await client.query(
      `INSERT INTO usuarios (nombre, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, nombre, email, created_at`,
      [nombre, email, passwordHash]
    );

    return res.status(201).json({
      success: true,
      message: 'Usuario registrado correctamente',
      data: result.rows[0],
    });
  } catch (error) {
    return next(error);
  } finally {
    if (client) {
      client.release();
    }
  }
}

async function login(req, res, next) {
  let client;

  try {
    client = await pool.connect();
    const email = req.body.email.trim().toLowerCase();
    const password = req.body.password;

    const result = await client.query(
      `SELECT id, nombre, email, password_hash
       FROM usuarios
       WHERE email = $1
       LIMIT 1`,
      [email]
    );

    if (result.rowCount === 0) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales incorrectas',
        errors: [],
      });
    }

    const user = result.rows[0];
    const passwordMatches = await bcrypt.compare(password, user.password_hash);

    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales incorrectas',
        errors: [],
      });
    }

    const token = jwt.sign(
      { email: user.email },
      process.env.JWT_SECRET,
      {
        subject: String(user.id),
        expiresIn: process.env.JWT_EXPIRES_IN,
      }
    );

    return res.status(200).json({
      success: true,
      message: 'Inicio de sesión exitoso',
      data: {
        token,
        usuario: removePasswordHash(user),
      },
    });
  } catch (error) {
    return next(error);
  } finally {
    if (client) {
      client.release();
    }
  }
}

async function me(req, res, next) {
  let client;

  try {
    client = await pool.connect();
    const userId = Number(req.user.sub);

    const result = await client.query(
      `SELECT id, nombre, email, created_at
       FROM usuarios
       WHERE id = $1
       LIMIT 1`,
      [userId]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado',
        errors: [],
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Usuario autenticado obtenido correctamente',
      data: result.rows[0],
    });
  } catch (error) {
    return next(error);
  } finally {
    if (client) {
      client.release();
    }
  }
}

module.exports = {
  register,
  login,
  me,
};
