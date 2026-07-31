const { pool } = require('../config/db');

function formatComputerRow(row) {
  return row;
}

async function listComputadoras(req, res, next) {
  let client;

  try {
    client = await pool.connect();
    const [countResult, dataResult] = await Promise.all([
      client.query('SELECT COUNT(*)::int AS count FROM computadoras'),
      client.query('SELECT * FROM computadoras ORDER BY id DESC'),
    ]);

    return res.status(200).json({
      success: true,
      message: 'Computadoras obtenidas correctamente',
      count: countResult.rows[0].count,
      data: dataResult.rows.map(formatComputerRow),
    });
  } catch (error) {
    return next(error);
  } finally {
    if (client) {
      client.release();
    }
  }
}

async function getComputadoraById(req, res, next) {
  let client;

  try {
    client = await pool.connect();
    const id = Number(req.params.id);
    const result = await client.query('SELECT * FROM computadoras WHERE id = $1 LIMIT 1', [id]);

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'Computadora no encontrada',
        errors: [],
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Computadora obtenida correctamente',
      data: formatComputerRow(result.rows[0]),
    });
  } catch (error) {
    return next(error);
  } finally {
    if (client) {
      client.release();
    }
  }
}

async function createComputadora(req, res, next) {
  let client;

  try {
    client = await pool.connect();
    const { codigo, marca, modelo, procesador, ram_gb, almacenamiento_gb, precio, stock, disponible } = req.body;

    const existing = await client.query('SELECT id FROM computadoras WHERE codigo = $1 LIMIT 1', [codigo.trim()]);

    if (existing.rowCount > 0) {
      return res.status(409).json({
        success: false,
        message: 'Ya existe una computadora con ese código',
        errors: [],
      });
    }

    const result = await client.query(
      `INSERT INTO computadoras (
        codigo, marca, modelo, procesador, ram_gb, almacenamiento_gb, precio, stock, disponible
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *`,
      [
        codigo.trim(),
        marca.trim(),
        modelo.trim(),
        procesador.trim(),
        ram_gb,
        almacenamiento_gb,
        precio,
        stock,
        disponible === true || disponible === 'true',
      ]
    );

    return res.status(201).json({
      success: true,
      message: 'Computadora creada correctamente',
      data: formatComputerRow(result.rows[0]),
    });
  } catch (error) {
    return next(error);
  } finally {
    if (client) {
      client.release();
    }
  }
}

async function updateComputadora(req, res, next) {
  let client;

  try {
    client = await pool.connect();
    const id = Number(req.params.id);
    const { codigo, marca, modelo, procesador, ram_gb, almacenamiento_gb, precio, stock, disponible } = req.body;

    const existing = await client.query('SELECT id FROM computadoras WHERE id = $1 LIMIT 1', [id]);

    if (existing.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'Computadora no encontrada',
        errors: [],
      });
    }

    const duplicateCode = await client.query(
      'SELECT id FROM computadoras WHERE codigo = $1 AND id <> $2 LIMIT 1',
      [codigo.trim(), id]
    );

    if (duplicateCode.rowCount > 0) {
      return res.status(409).json({
        success: false,
        message: 'Ya existe una computadora con ese código',
        errors: [],
      });
    }

    const result = await client.query(
      `UPDATE computadoras
       SET codigo = $1,
           marca = $2,
           modelo = $3,
           procesador = $4,
           ram_gb = $5,
           almacenamiento_gb = $6,
           precio = $7,
           stock = $8,
           disponible = $9,
           updated_at = NOW()
       WHERE id = $10
       RETURNING *`,
      [
        codigo.trim(),
        marca.trim(),
        modelo.trim(),
        procesador.trim(),
        ram_gb,
        almacenamiento_gb,
        precio,
        stock,
        disponible === true || disponible === 'true',
        id,
      ]
    );

    return res.status(200).json({
      success: true,
      message: 'Computadora actualizada correctamente',
      data: formatComputerRow(result.rows[0]),
    });
  } catch (error) {
    return next(error);
  } finally {
    if (client) {
      client.release();
    }
  }
}

async function deleteComputadora(req, res, next) {
  let client;

  try {
    client = await pool.connect();
    const id = Number(req.params.id);

    const result = await client.query('DELETE FROM computadoras WHERE id = $1 RETURNING *', [id]);

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'Computadora no encontrada',
        errors: [],
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Computadora eliminada correctamente',
      data: formatComputerRow(result.rows[0]),
    });
  } catch (error) {
    return next(error);
  } finally {
    if (client) {
      client.release();
    }
  }
}

async function searchComputadoras(req, res, next) {
  let client;

  try {
    client = await pool.connect();
    const conditions = [];
    const values = [];
    let index = 1;

    if (typeof req.query.marca === 'string' && req.query.marca.trim()) {
      conditions.push(`marca ILIKE $${index}`);
      values.push(`%${req.query.marca.trim()}%`);
      index += 1;
    }

    if (typeof req.query.disponible !== 'undefined') {
      const value = req.query.disponible === 'true';
      conditions.push(`disponible = $${index}`);
      values.push(value);
      index += 1;
    }

    if (typeof req.query.precioMin !== 'undefined') {
      const priceMin = Number(req.query.precioMin);
      conditions.push(`precio >= $${index}`);
      values.push(priceMin);
      index += 1;
    }

    if (typeof req.query.precioMax !== 'undefined') {
      const priceMax = Number(req.query.precioMax);
      conditions.push(`precio <= $${index}`);
      values.push(priceMax);
      index += 1;
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    if (
      typeof req.query.precioMin !== 'undefined' &&
      typeof req.query.precioMax !== 'undefined' &&
      Number(req.query.precioMin) > Number(req.query.precioMax)
    ) {
      return res.status(400).json({
        success: false,
        message: 'precioMin no puede ser mayor que precioMax',
        errors: [],
      });
    }

    const countQuery = `SELECT COUNT(*)::int AS count FROM computadoras ${whereClause}`;
    const dataQuery = `SELECT * FROM computadoras ${whereClause} ORDER BY id DESC`;

    const [countResult, dataResult] = await Promise.all([
      client.query(countQuery, values),
      client.query(dataQuery, values),
    ]);

    return res.status(200).json({
      success: true,
      message: 'Computadoras filtradas correctamente',
      count: countResult.rows[0].count,
      data: dataResult.rows.map(formatComputerRow),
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
  listComputadoras,
  getComputadoraById,
  createComputadora,
  updateComputadora,
  deleteComputadora,
  searchComputadoras,
};
