const express = require('express');
const { pool } = require('../config/db');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const result = await pool.query('SELECT NOW() AS now');

    return res.status(200).json({
      success: true,
      message: 'API funcionando correctamente',
      data: {
        api: 'online',
        database: 'connected',
        databaseTime: result.rows[0].now,
      },
    });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
