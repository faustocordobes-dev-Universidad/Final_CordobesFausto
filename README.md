# F-C Web Studio - Sistema de gestión

Trabajo práctico (Parcial 2) de **Plataformas de Desarrollo** - Escuela Da Vinci - Comisión ACN4AP.

**Alumno:** Fausto Cordobes

## Sobre el proyecto

F-C Web Studio es un emprendimiento que crea páginas web y apps para locales y emprendimientos (cartas virtuales, gestores de turnos, sistemas de gestión, tiendas online).

Esta aplicación es el sistema interno de la empresa: tiene una parte pública para mostrar los servicios y recibir consultas, y un panel privado donde cada integrante del equipo y cada cliente gestiona su parte según su rol.

Es una SPA hecha con **React + Vite**, **React Router**, **React Toastify** y **Tailwind CSS**. Los datos están cargados en el código y se guardan en el `localStorage` del navegador (no usa backend).

## Roles

| Rol | Qué puede hacer |
|---|---|
| **Administrador** | Gestionar usuarios y servicios, aprobar solicitudes y asignar desarrolladores, ver todos los proyectos y tickets, estadísticas generales, sueldos y facturación |
| **Comercial** | Gestionar prospectos (locales contactados y su seguimiento), leer las consultas que llegan desde la web, convertir prospectos en clientes y ver solicitudes |
| **Desarrollador** | Tablero con sus proyectos por etapa (Diseño, Desarrollo, Revisión, Entregado) y responder los tickets de soporte de sus proyectos |
| **Administración y Legales** | Liquidación de sueldos, facturación de proyectos y calendario de vencimientos impositivos |
| **Cliente** | Cotizador para armar su presupuesto, seguimiento del avance de su proyecto y pedidos de soporte |

> Los datos de sueldos, facturación y vencimientos (ARCA, rentas, municipalidad) son **ficticios** y solo sirven como demostración.

## Usuarios de prueba

Todos tienen la contraseña `1234`. En la pantalla de login también se pueden elegir con un clic.

| Rol | Email |
|---|---|
| Administrador | admin@fcweb.com |
| Comercial | comercial@fcweb.com |
| Desarrollador | dev@fcweb.com |
| Administración y Legales | contable@fcweb.com |
| Cliente | cliente@fcweb.com |

## Cómo correrlo

Se necesita tener instalado [Node.js](https://nodejs.org) (versión LTS).

```
npm install
npm run dev
```

Después abrir http://localhost:5173 en el navegador.

Para volver a los datos iniciales, borrar el `localStorage` del sitio desde las herramientas del navegador (F12 → Application → Local Storage).
