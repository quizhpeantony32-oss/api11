require('dotenv').config();

const app = require('./app');
const { testDatabaseConnection } = require('./config/db');

const PORT = Number(process.env.PORT) || 4000;
const HOST = '0.0.0.0';

function validateRequiredEnv() {
  const missingVars = [];

  if (!process.env.DATABASE_URL) {
    missingVars.push('DATABASE_URL');
  }

  if (!process.env.JWT_SECRET) {
    missingVars.push('JWT_SECRET');
  }

  if (missingVars.length > 0) {
    throw new Error(`Faltan variables de entorno obligatorias: ${missingVars.join(', ')}`);
  }
}

async function startServer() {
  try {
    validateRequiredEnv();
    await testDatabaseConnection();

    app.listen(PORT, HOST, () => {
      console.log(`Servidor escuchando en http://${HOST}:${PORT}`);
    });
  } catch (error) {
    console.error('No se pudo conectar a PostgreSQL al iniciar el servidor:', error);
    process.exit(1);
  }
}

startServer();
