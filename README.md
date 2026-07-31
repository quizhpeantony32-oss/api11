# API REST de Registro de Computadoras

API REST sencilla para una tienda de computadoras, construida con Node.js, Express y PostgreSQL. Permite registrar usuarios, autenticar con JWT y administrar computadoras mediante un CRUD completo.

## Tecnologías

- Node.js 22
- Express
- PostgreSQL
- pg
- bcryptjs
- jsonwebtoken
- cors
- dotenv
- express-validator
- helmet
- express-rate-limit
- nodemon

## Requisitos previos

- Node.js 22 o superior.
- PostgreSQL local o remoto.
- Una base de datos creada previamente, por ejemplo `pcbd`.

## Instalación

1. Instala dependencias:

```bash
npm install
```

2. Crea tu archivo `.env` tomando como base `.env.example`.

3. Configura `DATABASE_URL` con tu conexión real. Si tu instancia local usa la base `pcbd` y la contraseña que decidiste, colócala allí.

4. Ejecuta el script de inicialización:

```bash
npm run db:init
```

5. Inicia la API en desarrollo:

```bash
npm run dev
```

O en modo producción local:

```bash
npm start
```

## Variables de entorno

Configura estas variables en `.env` y también en Render cuando despliegues:

- `PORT=4000`
- `DATABASE_URL=postgresql://usuario:password@host:5432/pcbd`
- `DB_SSL=false`
- `JWT_SECRET=una_clave_larga_de_al_menos_32_caracteres`
- `JWT_EXPIRES_IN=2h`
- `FRONTEND_URLS=http://localhost:3000`
- `NODE_ENV=development`

## DB_SSL

- `DB_SSL=false` para PostgreSQL local.
- `DB_SSL=true` para Render u otros entornos donde se requiera SSL.

## Uso básico

### Registrar una cuenta

Envía un `POST /api/auth/register` con `nombre`, `email` y `password`.

### Iniciar sesión

Envía un `POST /api/auth/login` con `email` y `password`. La respuesta devuelve un JWT.

### Copiar el token

Toma el valor de `data.token` y úsalo en el encabezado:

```http
Authorization: Bearer TOKEN_JWT
```

### Probar el CRUD

- `POST /api/computadoras` crea una computadora.
- `GET /api/computadoras` lista todas.
- `GET /api/computadoras/:id` busca una por ID.
- `PUT /api/computadoras/:id` actualiza una computadora.
- `DELETE /api/computadoras/:id` elimina una computadora.

### Probar búsqueda

Usa `GET /api/computadoras/buscar` con cualquiera de estos filtros opcionales:

- `marca`
- `disponible`
- `precioMin`
- `precioMax`

Ejemplo:

```http
GET /api/computadoras/buscar?marca=Lenovo&disponible=true&precioMin=400&precioMax=1500
```

## Endpoints

### Salud

- `GET /api/health`

### Autenticación

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Computadoras

- `GET /api/computadoras`
- `GET /api/computadoras/buscar`
- `GET /api/computadoras/:id`
- `POST /api/computadoras`
- `PUT /api/computadoras/:id`
- `DELETE /api/computadoras/:id`

## Códigos HTTP

- `200`: operación correcta
- `201`: recurso creado
- `400`: datos o parámetros inválidos
- `401`: token ausente, inválido o credenciales incorrectas
- `404`: recurso inexistente
- `409`: correo o código duplicado
- `429`: demasiadas solicitudes de autenticación
- `500`: error interno del servidor

## Despliegue en Render

Configura estas opciones:

- Build Command: `npm install`
- Start Command: `npm start`
- Health Check Path: `/api/health`

En Render debes definir como variables de entorno al menos `DATABASE_URL`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `DB_SSL` y `FRONTEND_URLS`.

## Inicialización de la base de datos

El archivo `sql/schema.sql` crea las tablas, índices y datos de ejemplo. Se ejecuta con:

```bash
npm run db:init
```

## Pruebas desde VS Code

Usa el archivo `requests/api.http` para probar la API con REST Client o cualquier extensión compatible.
