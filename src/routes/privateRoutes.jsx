import { Suspense, lazy } from "react"
import ProtectedRoute from "../components/auth/ProtectedRoute.jsx"
import { ROLES } from "../utils/roles.js"

const Panel = lazy(() => import("../pages/panel/Panel.jsx"))
const Usuarios = lazy(() => import("../pages/panel/Usuarios.jsx"))
const ServiciosAdmin = lazy(() => import("../pages/panel/ServiciosAdmin.jsx"))
const Cotizador = lazy(() => import("../pages/panel/Cotizador.jsx"))
const Solicitudes = lazy(() => import("../pages/panel/Solicitudes.jsx"))
const ProyectosAdmin = lazy(() => import("../pages/panel/ProyectosAdmin.jsx"))
const Tablero = lazy(() => import("../pages/panel/Tablero.jsx"))
const MiProyecto = lazy(() => import("../pages/panel/MiProyecto.jsx"))
const Prospectos = lazy(() => import("../pages/panel/Prospectos.jsx"))
const Consultas = lazy(() => import("../pages/panel/Consultas.jsx"))
const Sueldos = lazy(() => import("../pages/panel/Sueldos.jsx"))
const Facturacion = lazy(() => import("../pages/panel/Facturacion.jsx"))
const Vencimientos = lazy(() => import("../pages/panel/Vencimientos.jsx"))
const Soporte = lazy(() => import("../pages/panel/Soporte.jsx"))
const Tickets = lazy(() => import("../pages/panel/Tickets.jsx"))
const Estadisticas = lazy(() => import("../pages/panel/Estadisticas.jsx"))

const { ADMIN, COMERCIAL, DESARROLLADOR, CONTABLE, CLIENTE } = ROLES

const privateRoutes = [
    {
        path: "/panel",
        element: (
            <Suspense fallback={<div>Cargando...</div>}>
                <ProtectedRoute element={<Panel />} />
            </Suspense>
        ),
    },
    {
        path: "/panel/usuarios",
        element: (
            <Suspense fallback={<div>Cargando...</div>}>
                <ProtectedRoute element={<Usuarios />} roles={[ADMIN]} />
            </Suspense>
        ),
    },
    {
        path: "/panel/servicios",
        element: (
            <Suspense fallback={<div>Cargando...</div>}>
                <ProtectedRoute element={<ServiciosAdmin />} roles={[ADMIN]} />
            </Suspense>
        ),
    },
    {
        path: "/panel/proyectos",
        element: (
            <Suspense fallback={<div>Cargando...</div>}>
                <ProtectedRoute element={<ProyectosAdmin />} roles={[ADMIN]} />
            </Suspense>
        ),
    },
    {
        path: "/panel/estadisticas",
        element: (
            <Suspense fallback={<div>Cargando...</div>}>
                <ProtectedRoute element={<Estadisticas />} roles={[ADMIN]} />
            </Suspense>
        ),
    },
    {
        path: "/panel/solicitudes",
        element: (
            <Suspense fallback={<div>Cargando...</div>}>
                <ProtectedRoute element={<Solicitudes />} roles={[ADMIN, COMERCIAL]} />
            </Suspense>
        ),
    },
    {
        path: "/panel/prospectos",
        element: (
            <Suspense fallback={<div>Cargando...</div>}>
                <ProtectedRoute element={<Prospectos />} roles={[COMERCIAL]} />
            </Suspense>
        ),
    },
    {
        path: "/panel/consultas",
        element: (
            <Suspense fallback={<div>Cargando...</div>}>
                <ProtectedRoute element={<Consultas />} roles={[COMERCIAL]} />
            </Suspense>
        ),
    },
    {
        path: "/panel/tablero",
        element: (
            <Suspense fallback={<div>Cargando...</div>}>
                <ProtectedRoute element={<Tablero />} roles={[DESARROLLADOR]} />
            </Suspense>
        ),
    },
    {
        path: "/panel/sueldos",
        element: (
            <Suspense fallback={<div>Cargando...</div>}>
                <ProtectedRoute element={<Sueldos />} roles={[CONTABLE, ADMIN]} />
            </Suspense>
        ),
    },
    {
        path: "/panel/facturacion",
        element: (
            <Suspense fallback={<div>Cargando...</div>}>
                <ProtectedRoute element={<Facturacion />} roles={[CONTABLE, ADMIN]} />
            </Suspense>
        ),
    },
    {
        path: "/panel/vencimientos",
        element: (
            <Suspense fallback={<div>Cargando...</div>}>
                <ProtectedRoute element={<Vencimientos />} roles={[CONTABLE]} />
            </Suspense>
        ),
    },
    {
        path: "/panel/cotizador",
        element: (
            <Suspense fallback={<div>Cargando...</div>}>
                <ProtectedRoute element={<Cotizador />} roles={[CLIENTE]} />
            </Suspense>
        ),
    },
    {
        path: "/panel/mi-proyecto",
        element: (
            <Suspense fallback={<div>Cargando...</div>}>
                <ProtectedRoute element={<MiProyecto />} roles={[CLIENTE]} />
            </Suspense>
        ),
    },
    {
        path: "/panel/tickets",
        element: (
            <Suspense fallback={<div>Cargando...</div>}>
                <ProtectedRoute element={<Tickets />} roles={[ADMIN, DESARROLLADOR]} />
            </Suspense>
        ),
    },
    {
        path: "/panel/soporte",
        element: (
            <Suspense fallback={<div>Cargando...</div>}>
                <ProtectedRoute element={<Soporte />} roles={[CLIENTE]} />
            </Suspense>
        ),
    },
]

export default privateRoutes
