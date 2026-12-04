import { useState } from "react"
import { Navigate, useNavigate } from "react-router"
import { toast } from "react-toastify"
import { login } from "../../services/usuarios"
import { useLogin, useUsuario } from "../../contexts/session.context"
import { ROLES, ROLE_LABELS } from "../../utils/roles"

const usuariosPrueba = [
    { rol: ROLES.ADMIN, email: "admin@fcweb.com" },
    { rol: ROLES.COMERCIAL, email: "comercial@fcweb.com" },
    { rol: ROLES.DESARROLLADOR, email: "dev@fcweb.com" },
    { rol: ROLES.CONTABLE, email: "contable@fcweb.com" },
    { rol: ROLES.CLIENTE, email: "cliente@fcweb.com" },
]

export default function Login() {
    const navigate = useNavigate()
    const onLogin = useLogin()
    const usuario = useUsuario()
    const [datos, setDatos] = useState({ email: "", password: "" })
    const [cargando, setCargando] = useState(false)

    if (usuario) return <Navigate to="/panel" />

    const actualizar = (e) => {
        const { name, value } = e.target
        setDatos({ ...datos, [name]: value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!datos.email || !datos.password) {
            toast.error("Completá email y contraseña")
            return
        }
        setCargando(true)
        login(datos.email, datos.password)
            .then((u) => {
                onLogin(u)
                toast.success("¡Bienvenido/a " + u.nombre + "!")
                navigate("/panel")
            })
            .catch((err) => console.log(err))
            .finally(() => setCargando(false))
    }

    const claseInput =
        "w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-200"

    return (
        <section className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
            <form
                onSubmit={handleSubmit}
                className="space-y-4 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
            >
                <h1 className="text-2xl font-semibold">Iniciar sesión</h1>
                <div>
                    <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="email">
                        Email
                    </label>
                    <input
                        className={claseInput}
                        id="email"
                        name="email"
                        type="email"
                        value={datos.email}
                        onChange={actualizar}
                        placeholder="tu@email.com"
                    />
                </div>
                <div>
                    <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="password">
                        Contraseña
                    </label>
                    <input
                        className={claseInput}
                        id="password"
                        name="password"
                        type="password"
                        value={datos.password}
                        onChange={actualizar}
                        placeholder="****"
                    />
                </div>
                <button
                    disabled={cargando}
                    className="w-full rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
                    type="submit"
                >
                    {cargando ? "Ingresando..." : "Ingresar"}
                </button>
            </form>

            <aside className="rounded-2xl border border-dashed border-indigo-300 bg-indigo-50 p-6">
                <h2 className="font-semibold text-indigo-800">Usuarios de prueba</h2>
                <p className="mb-4 text-sm text-indigo-700">
                    Hacé clic en uno para completar el formulario (contraseña: 1234).
                </p>
                <ul className="space-y-2">
                    {usuariosPrueba.map((u) => (
                        <li key={u.email}>
                            <button
                                type="button"
                                onClick={() => setDatos({ email: u.email, password: "1234" })}
                                className="w-full rounded-lg bg-white px-3 py-2 text-left text-sm shadow-sm hover:bg-indigo-100"
                            >
                                <span className="font-medium">{ROLE_LABELS[u.rol]}</span>
                                <span className="block text-slate-500">{u.email}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            </aside>
        </section>
    )
}
