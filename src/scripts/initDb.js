require('dotenv').config();

const fs = require('fs');
const path = require('path');
const { Client } = require('pg');
const { buildDbConfig } = require('../config/db');

async function initDb() {
  const client = new Client(buildDbConfig());
  const schemaPath = path.resolve(__dirname, '../../sql/schema.sql');

  try {
    const schema = fs.readFileSync(schemaPath, 'utf8');
    await client.connect();
    await client.query(schema);
    console.log('Base de datos inicializada correctamente.');
  } catch (error) {
    console.error('No se pudo inicializar la base de datos:', error.message);
    process.exitCode = 1;
  } finally {
    try {
      await client.end();
    } catch (endError) {
      console.error('No se pudo cerrar la conexión a PostgreSQL:', endError.message);
    }
  }
}

initDb();
