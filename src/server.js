require('dotenv').config();

const app = require('./app');
const { testDatabaseConnection } = require('./config/db');

const PORT = Number(process.env.PORT) || 4000;
const HOST = '0.0.0.0';

async function startServer() {
  try {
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
