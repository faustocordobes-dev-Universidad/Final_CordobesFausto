import { Suspense, lazy } from "react"

const Home = lazy(() => import("../pages/public/Home.jsx"))
const Servicios = lazy(() => import("../pages/public/Servicios.jsx"))
const Portfolio = lazy(() => import("../pages/public/Portfolio.jsx"))
const Contacto = lazy(() => import("../pages/public/Contacto.jsx"))
const Login = lazy(() => import("../pages/auth/Login.jsx"))
const Logout = lazy(() => import("../pages/auth/Logout.jsx"))
const SinPermiso = lazy(() => import("../pages/auth/SinPermiso.jsx"))
const NotFound = lazy(() => import("../pages/public/NotFound.jsx"))

const publicRoutes = [
    {
        path: "/",
        element: (
            <Suspense fallback={<div>Cargando...</div>}>
                <Home />
            </Suspense>
        ),
    },
    {
        path: "/servicios",
        element: (
            <Suspense fallback={<div>Cargando...</div>}>
                <Servicios />
            </Suspense>
        ),
    },
    {
        path: "/portfolio",
        element: (
            <Suspense fallback={<div>Cargando...</div>}>
                <Portfolio />
            </Suspense>
        ),
    },
    {
        path: "/contacto",
        element: (
            <Suspense fallback={<div>Cargando...</div>}>
                <Contacto />
            </Suspense>
        ),
    },
    {
        path: "/login",
        element: (
            <Suspense fallback={<div>Cargando...</div>}>
                <Login />
            </Suspense>
        ),
    },
    {
        path: "/logout",
        element: (
            <Suspense fallback={<div>Cargando...</div>}>
                <Logout />
            </Suspense>
        ),
    },
    {
        path: "/sin-permiso",
        element: (
            <Suspense fallback={<div>Cargando...</div>}>
                <SinPermiso />
            </Suspense>
        ),
    },
    {
        path: "*",
        element: (
            <Suspense fallback={<div>Cargando...</div>}>
                <NotFound />
            </Suspense>
        ),
    },
]

export default publicRoutes
