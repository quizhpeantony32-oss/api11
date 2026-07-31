CREATE TABLE IF NOT EXISTS usuarios (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT usuarios_nombre_min_len CHECK (CHAR_LENGTH(nombre) >= 2)
);

CREATE TABLE IF NOT EXISTS computadoras (
  id SERIAL PRIMARY KEY,
  codigo VARCHAR(100) NOT NULL UNIQUE,
  marca VARCHAR(100) NOT NULL,
  modelo VARCHAR(100) NOT NULL,
  procesador VARCHAR(150) NOT NULL,
  ram_gb INTEGER NOT NULL CHECK (ram_gb > 0),
  almacenamiento_gb INTEGER NOT NULL CHECK (almacenamiento_gb > 0),
  precio NUMERIC(12,2) NOT NULL CHECK (precio > 0),
  stock INTEGER NOT NULL CHECK (stock >= 0),
  disponible BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT computadoras_codigo_min_len CHECK (CHAR_LENGTH(codigo) >= 2),
  CONSTRAINT computadoras_marca_min_len CHECK (CHAR_LENGTH(marca) >= 2),
  CONSTRAINT computadoras_modelo_min_len CHECK (CHAR_LENGTH(modelo) >= 2)
);

CREATE INDEX IF NOT EXISTS idx_usuarios_email ON usuarios (email);
CREATE INDEX IF NOT EXISTS idx_computadoras_marca ON computadoras (marca);
CREATE INDEX IF NOT EXISTS idx_computadoras_disponible ON computadoras (disponible);

INSERT INTO computadoras (codigo, marca, modelo, procesador, ram_gb, almacenamiento_gb, precio, stock, disponible)
VALUES
  ('PC-001', 'Lenovo', 'ThinkCentre M70s', 'Intel Core i5', 16, 512, 899.99, 10, TRUE),
  ('PC-002', 'Dell', 'OptiPlex 7000', 'Intel Core i7', 32, 1024, 1299.99, 5, TRUE),
  ('PC-003', 'HP', 'ProDesk 400', 'AMD Ryzen 5', 8, 256, 649.99, 8, FALSE)
ON CONFLICT (codigo) DO NOTHING;
