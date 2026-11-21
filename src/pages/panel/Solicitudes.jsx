import { useState } from "react"
import { toast } from "react-toastify"
import { create, update } from "../../services/api"
import { useModal } from "../../contexts/modal.context"
import { useUsuario } from "../../contexts/session.context"
import { useColeccion } from "../../hooks/useColeccion"
import { formatearPrecio, formatearFecha, hoy } from "../../utils/formato"
import { ROLES } from "../../utils/roles"
import Badge from "../../components/ui/Badge"

const filtros = ["todas", "pendiente", "aprobada", "rechazada"]

export default function Solicitudes() {
    const usuario = useUsuario()
    const { openModal } = useModal()
    const { datos: solicitudes, setDatos: setSolicitudes } = useColeccion("solicitudes")
    const { datos: usuarios } = useColeccion("usuarios")
    const [filtro, setFiltro] = useState("todas")
    const [devElegido, setDevElegido] = useState({})

    const desarrolladores = usuarios.filter((u) => u.rol === ROLES.DESARROLLADOR)
    const esAdmin = usuario.rol === ROLES.ADMIN

    const cambiarEstado = (solicitud, estado) => {
        update("solicitudes", solicitud.id, { estado })
            .then((actualizada) => {
                setSolicitudes(solicitudes.map((s) => (s.id === actualizada.id ? actualizada : s)))
            })
            .catch((err) => console.log(err))
    }

    const aprobar = async (solicitud) => {
        const dev = desarrolladores.find((d) => d.id == devElegido[solicitud.id])
        if (!dev) {
            toast.error("Elegí un desarrollador para el proyecto")
            return
        }

        const isConfirmed = await openModal({
            title: "Aprobar solicitud",
            text: "Se va a crear el proyecto y asignar a " + dev.nombre + ".",
        })
        if (!isConfirmed) return

        create("proyectos", {
            nombre: solicitud.servicios[0] + " - " + solicitud.clienteNombre,
            clienteId: solicitud.clienteId,
            clienteNombre: solicitud.clienteNombre,
            devId: dev.id,
            devNombre: dev.nombre,
            servicios: solicitud.servicios,
            total: solicitud.total,
            abonoMensual: solicitud.abonoMensual,
            etapa: "diseno",
            fechaInicio: hoy(),
        })
            .then(() => {
                cambiarEstado(solicitud, "aprobada")
                toast.success("Solicitud aprobada y proyecto creado")
            })
            .catch((err) => console.log(err))
    }

    const rechazar = async (solicitud) => {
        const isConfirmed = await openModal({
            title: "Rechazar solicitud",
            text: "¿Seguro que querés rechazar la solicitud de " + solicitud.clienteNombre + "?",
        })
        if (isConfirmed) {
            cambiarEstado(solicitud, "rechazada")
            toast.info("Solicitud rechazada")
        }
    }

    const filtradas = solicitudes.filter((s) => filtro === "todas" || s.estado === filtro)

    return (
        <section className="space-y-6">
            <h1 className="text-2xl font-bold">Solicitudes de presupuesto</h1>

            <div className="flex flex-wrap gap-2">
                {filtros.map((f) => (
                    <button
                        key={f}
                        onClick={() => setFiltro(f)}
                        className={
                            "rounded-full px-4 py-1 text-sm font-medium capitalize " +
                            (filtro === f
                                ? "bg-indigo-600 text-white"
                                : "bg-white text-slate-600 ring-1 ring-slate-200")
                        }
                    >
                        {f}
                    </button>
                ))}
            </div>

            {filtradas.length === 0 && <p className="text-slate-500">No hay solicitudes.</p>}

            <div className="grid gap-4 md:grid-cols-2">
                {filtradas.map((s) => (
                    <article key={s.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="flex items-start justify-between gap-3">
                            <div>
                                <h2 className="font-semibold">{s.clienteNombre}</h2>
                                <p className="text-xs text-slate-500">{formatearFecha(s.fecha)}</p>
                            </div>
                            <Badge valor={s.estado} texto={s.estado} />
                        </div>
                        <p className="mt-3 text-sm">
                            <span className="font-medium">Servicios:</span> {s.servicios.join(", ")}
                        </p>
                        {s.extras.length > 0 && <p className="text-sm text-slate-500">Extras: {s.extras.join(", ")}</p>}
                        {s.urgente && <p className="text-sm font-medium text-amber-700">⚡ Urgente</p>}
                        {s.comentario && (
                            <p className="mt-2 rounded-lg bg-slate-50 p-2 text-sm italic text-slate-600">
                                "{s.comentario}"
                            </p>
                        )}
                        <p className="mt-3 font-bold text-indigo-700">
                            {formatearPrecio(s.total)}{" "}
                            <span className="text-xs font-normal text-slate-500">
                                + {formatearPrecio(s.abonoMensual)}/mes
                            </span>
                        </p>

                        {s.estado === "pendiente" && esAdmin && (
                            <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                                <select
                                    className="flex-1 rounded-lg border border-slate-300 px-2 py-1 text-sm"
                                    value={devElegido[s.id] ?? ""}
                                    onChange={(e) => setDevElegido({ ...devElegido, [s.id]: e.target.value })}
                                >
                                    <option value="">Asignar desarrollador</option>
                                    {desarrolladores.map((d) => (
                                        <option key={d.id} value={d.id}>
                                            {d.nombre}
                                        </option>
                                    ))}
                                </select>
                                <button
                                    onClick={() => aprobar(s)}
                                    className="rounded-lg bg-emerald-600 px-3 py-1 text-sm font-medium text-white hover:bg-emerald-700"
                                >
                                    Aprobar
                                </button>
                                <button
                                    onClick={() => rechazar(s)}
                                    className="rounded-lg bg-red-600 px-3 py-1 text-sm font-medium text-white hover:bg-red-700"
                                >
                                    Rechazar
                                </button>
                            </div>
                        )}
                        {s.estado === "pendiente" && !esAdmin && (
                            <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
                                Pendiente de aprobación del administrador.
                            </p>
                        )}
                    </article>
                ))}
            </div>
        </section>
    )
}
