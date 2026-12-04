import { Link } from "react-router"
import { useUsuario } from "../../contexts/session.context"
import { ROLE_LABELS } from "../../utils/roles"
import { seccionesPorRol } from "../../utils/secciones"

export default function Panel() {
    const usuario = useUsuario()
    const secciones = seccionesPorRol(usuario.rol)

    return (
        <section>
            <div className="mb-8">
                <p className="text-sm text-slate-500">Panel de {ROLE_LABELS[usuario.rol]}</p>
                <h1 className="text-3xl font-bold">Hola, {usuario.nombre} 👋</h1>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {secciones.map((s) => (
                    <Link
                        key={s.path}
                        to={"/panel/" + s.path}
                        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                    >
                        <span className="text-3xl">{s.icono}</span>
                        <h2 className="mt-3 text-lg font-semibold">{s.titulo}</h2>
                        <p className="text-sm text-slate-500">{s.descripcion}</p>
                    </Link>
                ))}
            </div>
        </section>
    )
}
