import { Link } from "react-router"
import { useUsuario } from "../../contexts/session.context"
import { useColeccion } from "../../hooks/useColeccion"
import { ETAPAS, ETAPA_LABELS, progreso } from "../../utils/etapas"
import { formatearPrecio, formatearFecha } from "../../utils/formato"
import BarraProgreso from "../../components/ui/BarraProgreso"

export default function MiProyecto() {
    const usuario = useUsuario()
    const { datos: proyectos, cargando } = useColeccion("proyectos")

    const misProyectos = proyectos.filter((p) => p.clienteId === usuario.id)

    return (
        <section className="space-y-6">
            <h1 className="text-2xl font-bold">Mi proyecto</h1>

            {cargando && <p className="text-slate-500">Cargando...</p>}
            {!cargando && misProyectos.length === 0 && (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
                    <p className="text-slate-500">Todavía no tenés proyectos en marcha.</p>
                    <Link
                        to="/panel/cotizador"
                        className="mt-3 inline-block font-medium text-indigo-600 hover:underline"
                    >
                        Pedí tu presupuesto →
                    </Link>
                </div>
            )}

            {misProyectos.map((p) => (
                <article key={p.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                            <h2 className="text-xl font-semibold">{p.nombre}</h2>
                            <p className="text-sm text-slate-500">
                                Iniciado el {formatearFecha(p.fechaInicio)} · A cargo de {p.devNombre || "sin asignar"}
                            </p>
                        </div>
                        <p className="text-2xl font-bold text-indigo-700">{progreso(p.etapa)}%</p>
                    </div>

                    <div className="my-6">
                        <BarraProgreso porcentaje={progreso(p.etapa)} />
                    </div>

                    <ol className="grid grid-cols-4 gap-2 text-center text-sm">
                        {ETAPAS.map((etapa, i) => {
                            const hecha = i <= ETAPAS.indexOf(p.etapa)
                            return (
                                <li key={etapa}>
                                    <span
                                        className={
                                            "mx-auto mb-1 flex h-8 w-8 items-center justify-center rounded-full font-bold " +
                                            (hecha ? "bg-indigo-600 text-white" : "bg-slate-200 text-slate-500")
                                        }
                                    >
                                        {hecha ? "✓" : i + 1}
                                    </span>
                                    <span className={hecha ? "font-medium" : "text-slate-400"}>
                                        {ETAPA_LABELS[etapa]}
                                    </span>
                                </li>
                            )
                        })}
                    </ol>

                    <div className="mt-6 grid gap-2 border-t border-slate-100 pt-4 text-sm sm:grid-cols-2">
                        <p>
                            <span className="text-slate-500">Servicios:</span> {p.servicios.join(", ")}
                        </p>
                        <p>
                            <span className="text-slate-500">Inversión:</span> {formatearPrecio(p.total)} +{" "}
                            {formatearPrecio(p.abonoMensual)}/mes
                        </p>
                    </div>
                </article>
            ))}
        </section>
    )
}
