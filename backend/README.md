# API F-C Web Studio

Backend del sistema de gestión de F-C Web Studio. Final de Plataformas de Desarrollo.

Alumno: Fausto Cordobes · Comisión ACN4AP

## Tecnologías

- Node.js + Express
- PostgreSQL con `pg`
- `bcrypt` para las contraseñas
- `jsonwebtoken` para el access token
- `zod` para validar los datos (DTOs)
- `dotenv` y `cors`

## Cómo levantarlo

1. Crear la base de datos `fcwebstudio` en PostgreSQL y ejecutar el script `db/fcwebstudio.sql`.
2. Copiar `.env.example` como `.env` y completar los datos de la base.
3. Instalar y correr:

```
npm install
npm run dev
```

La API queda en `http://localhost:3000`. En la raíz hay una página con todos los endpoints.

## Usuarios de prueba

Todos con contraseña `1234`:

| Rol | Email |
| --- | --- |
| Administrador | admin@fcweb.com |
| Comercial | comercial@fcweb.com |
| Desarrollador | dev@fcweb.com |
| Administración y Legales | contable@fcweb.com |
| Cliente | cliente@fcweb.com |

## Estructura

```
config/        variables de entorno
db/            conexión y script SQL
dtos/          validaciones con zod
routes/        rutas de cada entidad
controllers/   reciben la petición y responden
services/      consultas a la base de datos
middlewares/   token, roles y manejador de errores
utils/         jwt y errores
public/        página de inicio de la API
```
