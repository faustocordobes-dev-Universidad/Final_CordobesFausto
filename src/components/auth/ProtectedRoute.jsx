import { Navigate } from "react-router"
import { useUsuario } from "../../contexts/session.context"

export default function ProtectedRoute({ element, roles }) {
    const usuario = useUsuario()

    if (!usuario) return <Navigate to="/login" />
    if (roles && !roles.includes(usuario.rol)) return <Navigate to="/sin-permiso" />
    return element
}
