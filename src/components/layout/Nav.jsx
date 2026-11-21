import { useState } from "react"
import { Link, NavLink } from "react-router"
import { useUsuario } from "../../contexts/session.context"
import { ROLE_LABELS } from "../../utils/roles"

const linksPublicos = [
    { to: "/", texto: "Inicio" },
    { to: "/servicios", texto: "Servicios" },
    { to: "/portfolio", texto: "Portfolio" },
    { to: "/contacto", texto: "Contacto" },
]

export default function Nav() {
    const [abierto, setAbierto] = useState(false)
    const usuario = useUsuario()

    const claseLink = ({ isActive }) =>
        "rounded-lg px-3 py-2 text-sm font-medium transition " +
        (isActive ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:text-indigo-600")

    const cerrar = () => setAbierto(false)

    return (
        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
                <Link to="/" className="text-xl font-bold text-slate-800">
                    F-C <span className="text-indigo-600">Web Studio</span>
                </Link>

                <button
                    className="rounded-lg border border-slate-300 px-3 py-1 sm:hidden"
                    onClick={() => setAbierto(!abierto)}
                >
                    ☰
                </button>

                <div
                    className={
                        (abierto ? "flex" : "hidden") +
                        " absolute left-0 top-full w-full flex-col gap-1 border-b border-slate-200 bg-white p-4 sm:static sm:flex sm:w-auto sm:flex-row sm:items-center sm:border-0 sm:p-0"
                    }
                >
                    {linksPublicos.map((link) => (
                        <NavLink key={link.to} to={link.to} end className={claseLink} onClick={cerrar}>
                            {link.texto}
                        </NavLink>
                    ))}

                    {usuario ? (
                        <>
                            <NavLink to="/panel" className={claseLink} onClick={cerrar}>
                                Mi panel
                            </NavLink>
                            <span className="px-3 text-xs text-slate-500 sm:border-l sm:border-slate-200">
                                {usuario.nombre} · {ROLE_LABELS[usuario.rol]}
                            </span>
                            <Link
                                to="/logout"
                                onClick={cerrar}
                                className="rounded-lg border border-slate-300 px-4 py-2 text-center text-sm font-medium text-slate-700 hover:bg-slate-100"
                            >
                                Salir
                            </Link>
                        </>
                    ) : (
                        <Link
                            to="/login"
                            onClick={cerrar}
                            className="rounded-lg bg-indigo-600 px-4 py-2 text-center text-sm font-medium text-white transition hover:bg-indigo-700 sm:ml-2"
                        >
                            Ingresar
                        </Link>
                    )}
                </div>
            </nav>
        </header>
    )
}
