CREATE TABLE IF NOT EXISTS consultas (
  request_id TEXT PRIMARY KEY NOT NULL,
  servicio TEXT NOT NULL CHECK (servicio IN ('prestamos', 'crece-negocios', 'paginas-web', 'otros-servicios')),
  nombre TEXT NOT NULL CHECK (length(nombre) BETWEEN 2 AND 100),
  contacto TEXT NOT NULL CHECK (length(contacto) BETWEEN 5 AND 120),
  detalles_json TEXT NOT NULL CHECK (json_valid(detalles_json)),
  estado TEXT NOT NULL DEFAULT 'Nueva' CHECK (estado IN ('Nueva', 'En revisión', 'Contactada', 'Cerrada')),
  creado_en TEXT NOT NULL
);
