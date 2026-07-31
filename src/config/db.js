const { Pool } = require('pg');

function buildDbConfig() {
  const sslEnabled = String(process.env.DB_SSL).toLowerCase() === 'true';

  return {
    connectionString: process.env.DATABASE_URL,
    ssl: sslEnabled ? { rejectUnauthorized: false } : false,
  };
}

const pool = new Pool(buildDbConfig());

pool.on('error', (error) => {
  console.error('Error inesperado en el pool de PostgreSQL:', error);
});

async function testDatabaseConnection() {
  const result = await pool.query('SELECT NOW() AS now');
  return result.rows[0];
}

module.exports = {
  pool,
  buildDbConfig,
  testDatabaseConnection,
};
