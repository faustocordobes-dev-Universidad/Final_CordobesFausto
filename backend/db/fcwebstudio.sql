DROP TABLE IF EXISTS portfolio, tickets, vencimientos, facturas, sueldos, consultas, prospectos, solicitudes, proyectos, servicios, usuarios;

CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(100) NOT NULL,
    rol VARCHAR(20) NOT NULL,
    activo BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP
);

CREATE TABLE servicios (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    precio INTEGER NOT NULL,
    abono_mensual INTEGER DEFAULT 0,
    icono VARCHAR(10)
);

CREATE TABLE portfolio (
    id SERIAL PRIMARY KEY,
    tipo VARCHAR(100) NOT NULL,
    ejemplo VARCHAR(100),
    descripcion TEXT
);

CREATE TABLE proyectos (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    cliente_id INTEGER REFERENCES usuarios(id),
    cliente_nombre VARCHAR(100),
    dev_id INTEGER REFERENCES usuarios(id),
    dev_nombre VARCHAR(100),
    servicios TEXT[] DEFAULT '{}',
    total INTEGER DEFAULT 0,
    abono_mensual INTEGER DEFAULT 0,
    etapa VARCHAR(20) DEFAULT 'diseno',
    fecha_inicio DATE
);

CREATE TABLE solicitudes (
    id SERIAL PRIMARY KEY,
    cliente_id INTEGER REFERENCES usuarios(id),
    cliente_nombre VARCHAR(100),
    servicios TEXT[] DEFAULT '{}',
    extras TEXT[] DEFAULT '{}',
    urgente BOOLEAN DEFAULT false,
    total INTEGER DEFAULT 0,
    abono_mensual INTEGER DEFAULT 0,
    comentario TEXT,
    estado VARCHAR(20) DEFAULT 'pendiente',
    fecha DATE
);

CREATE TABLE prospectos (
    id SERIAL PRIMARY KEY,
    local VARCHAR(100) NOT NULL,
    rubro VARCHAR(100),
    contacto VARCHAR(100),
    telefono VARCHAR(50),
    estado VARCHAR(20) DEFAULT 'nuevo',
    proximo_seguimiento DATE,
    notas TEXT
);

CREATE TABLE consultas (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    mensaje TEXT NOT NULL,
    fecha DATE,
    leida BOOLEAN DEFAULT false
);

CREATE TABLE sueldos (
    id SERIAL PRIMARY KEY,
    empleado_id INTEGER REFERENCES usuarios(id),
    empleado_nombre VARCHAR(100),
    periodo VARCHAR(7) NOT NULL,
    sueldo_base INTEGER DEFAULT 0,
    extras INTEGER DEFAULT 0,
    descuentos INTEGER DEFAULT 0,
    estado VARCHAR(20) DEFAULT 'pendiente'
);

CREATE TABLE facturas (
    id SERIAL PRIMARY KEY,
    numero VARCHAR(20) NOT NULL,
    cliente_nombre VARCHAR(100),
    concepto VARCHAR(200),
    monto INTEGER DEFAULT 0,
    fecha DATE,
    vencimiento DATE,
    estado VARCHAR(20) DEFAULT 'pendiente'
);

CREATE TABLE vencimientos (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    organismo VARCHAR(100),
    fecha DATE,
    monto INTEGER DEFAULT 0,
    estado VARCHAR(20) DEFAULT 'pendiente'
);

CREATE TABLE tickets (
    id SERIAL PRIMARY KEY,
    cliente_id INTEGER REFERENCES usuarios(id),
    cliente_nombre VARCHAR(100),
    proyecto_id INTEGER REFERENCES proyectos(id) ON DELETE SET NULL,
    proyecto_nombre VARCHAR(150),
    asunto VARCHAR(150) NOT NULL,
    descripcion TEXT,
    prioridad VARCHAR(20) DEFAULT 'media',
    estado VARCHAR(20) DEFAULT 'abierto',
    fecha DATE,
    respuestas JSONB DEFAULT '[]'
);

INSERT INTO usuarios (nombre, email, password, rol) VALUES
('Fausto Cordobes', 'admin@fcweb.com', '$2b$10$Qb65Zs25QlTLxtnqq6zBCe9GTFmimP/oeUs/jZ9kDQJ79WhTX3mIG', 'admin'),
('Lucía Gómez', 'comercial@fcweb.com', '$2b$10$Qb65Zs25QlTLxtnqq6zBCe9GTFmimP/oeUs/jZ9kDQJ79WhTX3mIG', 'comercial'),
('Martín Ríos', 'dev@fcweb.com', '$2b$10$Qb65Zs25QlTLxtnqq6zBCe9GTFmimP/oeUs/jZ9kDQJ79WhTX3mIG', 'dev'),
('Carla Méndez', 'contable@fcweb.com', '$2b$10$Qb65Zs25QlTLxtnqq6zBCe9GTFmimP/oeUs/jZ9kDQJ79WhTX3mIG', 'contable'),
('Crepería del Lago', 'cliente@fcweb.com', '$2b$10$Qb65Zs25QlTLxtnqq6zBCe9GTFmimP/oeUs/jZ9kDQJ79WhTX3mIG', 'cliente');

INSERT INTO servicios (nombre, descripcion, precio, abono_mensual, icono) VALUES
('Landing page', 'Página de presentación para tu local: quiénes son, ubicación, horarios y botón de WhatsApp.', 120000, 8000, '🌐'),
('Carta virtual con QR', 'Menú digital para bares y restaurantes, fácil de actualizar y con código QR para las mesas.', 90000, 6000, '📱'),
('Gestor de turnos', 'Agenda online para consultorios, peluquerías y centros de estética, con recordatorios.', 250000, 15000, '📅'),
('Sistema de gestión', 'Stock, caja y ventas para comercios y supermercados chicos.', 380000, 20000, '📦'),
('Tienda online', 'Catálogo de productos con carrito y pedidos por WhatsApp.', 300000, 18000, '🛒'),
('App a medida', 'Para cooperativas, clínicas o emprendimientos con necesidades especiales.', 600000, 30000, '🛠️');

INSERT INTO portfolio (tipo, ejemplo, descripcion) VALUES
('Carta virtual', 'Crepería', 'Menú digital con categorías y fotos de los platos.'),
('Gestor de turnos', 'Centro odontológico', 'Agenda de turnos, pacientes y recordatorios.'),
('App para cooperativas', 'Cooperativa de agua', 'Fichaje del personal y órdenes de trabajo.'),
('Gestor de eventos', 'Local nocturno', 'Agenda de eventos, reservas y cupos.'),
('Sistema de gestión', 'Supermercado', 'Control de stock, proveedores y caja.'),
('Sistema para restaurantes', 'Restaurante', 'Mesas, pedidos y cierre de caja.');

INSERT INTO proyectos (nombre, cliente_id, cliente_nombre, dev_id, dev_nombre, servicios, total, abono_mensual, etapa, fecha_inicio) VALUES
('Carta virtual Crepería del Lago', 5, 'Crepería del Lago', 3, 'Martín Ríos', '{"Carta virtual con QR"}', 90000, 6000, 'desarrollo', '2026-11-02'),
('Turnos Consultorio Sur', NULL, 'Consultorio Odontológico Sur', 3, 'Martín Ríos', '{"Gestor de turnos"}', 250000, 15000, 'revision', '2026-10-15'),
('Landing Cervecería Lacar', NULL, 'Cervecería Lacar', NULL, '', '{"Landing page"}', 120000, 8000, 'diseno', '2026-11-18');

INSERT INTO solicitudes (cliente_id, cliente_nombre, servicios, extras, total, abono_mensual, comentario, estado, fecha) VALUES
(5, 'Crepería del Lago', '{"Tienda online"}', '{"Dominio .com.ar"}', 315000, 18000, 'Queremos vender crepes congelados por WhatsApp.', 'pendiente', '2026-11-19');

INSERT INTO prospectos (local, rubro, contacto, telefono, estado, proximo_seguimiento, notas) VALUES
('Heladería Glaciar', 'Heladería', 'glaciar@mail.com', '2944 555-101', 'interesado', '2026-11-25', 'Quiere carta virtual y pedidos por WhatsApp.'),
('Gimnasio Andino', 'Gimnasio', 'andino.gym@mail.com', '2944 555-202', 'contactado', '2026-11-15', 'Le interesa el gestor de turnos para clases.'),
('Ferretería El Tornillo', 'Ferretería', 'eltornillo@mail.com', '2944 555-303', 'nuevo', '2026-11-28', '');

INSERT INTO consultas (nombre, email, mensaje, fecha, leida) VALUES
('Sofía Paz', 'sofia.paz@mail.com', 'Tengo una peluquería y quiero que mis clientas saquen turno online.', '2026-11-20', false);

INSERT INTO sueldos (empleado_id, empleado_nombre, periodo, sueldo_base, extras, descuentos, estado) VALUES
(2, 'Lucía Gómez', '2026-10', 650000, 80000, 120000, 'pagado'),
(3, 'Martín Ríos', '2026-10', 800000, 50000, 150000, 'pagado'),
(2, 'Lucía Gómez', '2026-11', 650000, 0, 120000, 'pendiente'),
(3, 'Martín Ríos', '2026-11', 800000, 100000, 150000, 'pendiente');

INSERT INTO facturas (numero, cliente_nombre, concepto, monto, fecha, vencimiento, estado) VALUES
('0001-00000001', 'Consultorio Odontológico Sur', 'Gestor de turnos - anticipo 50%', 125000, '2026-10-15', '2026-10-30', 'cobrada'),
('0001-00000002', 'Crepería del Lago', 'Carta virtual con QR', 90000, '2026-11-02', '2026-11-17', 'pendiente'),
('0001-00000003', 'Consultorio Odontológico Sur', 'Abono mensual noviembre', 15000, '2026-11-10', '2026-11-30', 'pendiente');

INSERT INTO vencimientos (titulo, organismo, fecha, monto, estado) VALUES
('Cuota monotributo (ejemplo)', 'ARCA', '2026-11-20', 45000, 'pagado'),
('Ingresos brutos (ejemplo)', 'Rentas provincial', '2026-11-24', 18000, 'pendiente'),
('Cargas sociales empleados (ejemplo)', 'ARCA', '2026-12-10', 230000, 'pendiente'),
('Tasa comercial (ejemplo)', 'Municipalidad', '2026-12-15', 12000, 'pendiente');

INSERT INTO tickets (cliente_id, cliente_nombre, proyecto_id, proyecto_nombre, asunto, descripcion, prioridad, estado, fecha, respuestas) VALUES
(5, 'Crepería del Lago', 1, 'Carta virtual Crepería del Lago', 'Cambiar precio de los crepes dulces', 'Subieron los costos y necesito actualizar los precios de la sección dulces.', 'media', 'en curso', '2026-11-18', '[{"autor": "Martín Ríos", "texto": "¡Hola! Ya lo estoy cargando, mañana queda listo.", "fecha": "2026-11-19"}]');
