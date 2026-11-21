import { createBrowserRouter } from "react-router"
import { RouterProvider } from "react-router/dom"
import Layout from "./components/layout/Layout.jsx"
import publicRoutes from "./routes/publicRoutes.jsx"
import privateRoutes from "./routes/privateRoutes.jsx"
import { SessionProvider } from "./contexts/session.context.jsx"
import { ModalProvider } from "./contexts/modal.context.jsx"

const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [...privateRoutes, ...publicRoutes],
    },
])

export default function App() {
    return (
        <SessionProvider>
            <ModalProvider>
                <RouterProvider router={router} />
            </ModalProvider>
        </SessionProvider>
    )
}
