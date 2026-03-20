CREATE SCHEMA IF NOT EXISTS doc;

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS doc.usuarios (
    id_usuario TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    nombre VARCHAR(200),
    documento VARCHAR(50),
    carnet VARCHAR(50),
    email VARCHAR(250),
    contrasenia VARCHAR(50),
    bloqueado CHAR(1),
    ultimo_login TIMESTAMP,
    activo CHAR(1) DEFAULT 'A',
    fecha_creacion TIMESTAMP DEFAULT now()
);
