import { useState } from "react"
import { toast } from "react-toastify"
import { create } from "../../services/api"
import { useUsuario } from "../../contexts/session.context"
import { useColeccion } from "../../hooks/useColeccion"
import { formatearPrecio, formatearFecha, hoy } from "../../utils/formato"
import OpcionServicio from "../../components/cotizador/OpcionServicio"
import Badge from "../../components/ui/Badge"

const extrasDisponibles = [
    { id: "dominio", nombre: "Dominio .com.ar", precio: 15000 },
    { id: "logo", nombre: "Diseño de logo", precio: 40000 },
    { id: "fotos", nombre: "Fotos de productos", precio: 25000 },
    { id: "capacitacion", nombre: "Capacitación al personal", precio: 20000 },
]

export default function Cotizador() {
    const usuario = useUsuario()
    const { datos: servicios } = useColeccion("servicios")
    const { datos: solicitudes, setDatos: setSolicitudes } = useColeccion("solicitudes")
    const [elegidos, setElegidos] = useState([])
    const [extras, setExtras] = useState([])
    const [urgente, setUrgente] = useState(false)
    const [comentario, setComentario] = useState("")

    const toggleServicio = (id) => {
        if (elegidos.includes(id)) {
            setElegidos(elegidos.filter((e) => e !== id))
        } else {
            setElegidos([...elegidos, id])
        }
    }

    const toggleExtra = (id) => {
        if (extras.includes(id)) {
            setExtras(extras.filter((e) => e !== id))
        } else {
            setExtras([...extras, id])
        }
    }

    const serviciosElegidos = servicios.filter((s) => elegidos.includes(s.id))
    const extrasElegidos = extrasDisponibles.filter((e) => extras.includes(e.id))

    const subtotal =
        serviciosElegidos.reduce((acc, s) => acc + s.precio, 0) + extrasElegidos.reduce((acc, e) => acc + e.precio, 0)
    const recargo = urgente ? subtotal * 0.2 : 0
    const total = subtotal + recargo
    const abonoMensual = serviciosElegidos.reduce((acc, s) => acc + s.abonoMensual, 0)

    const misSolicitudes = solicitudes.filter((s) => s.clienteId === usuario.id)

    const enviar = () => {
        if (serviciosElegidos.length === 0) {
            toast.error("Elegí al menos un servicio")
            return
        }

        create("solicitudes", {
            clienteId: usuario.id,
            clienteNombre: usuario.nombre,
            servicios: serviciosElegidos.map((s) => s.nombre),
            extras: extrasElegidos.map((e) => e.nombre),
            urgente,
            total,
            abonoMensual,
            comentario,
            estado: "pendiente",
            fecha: hoy(),
        })
            .then((nueva) => {
                setSolicitudes([...solicitudes, nueva])
                toast.success("¡Solicitud enviada! Te vamos a contactar pronto")
                setElegidos([])
                setExtras([])
                setUrgente(false)
                setComentario("")
            })
            .catch((err) => console.log(err))
    }

    return (
        <section className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold">Cotizador</h1>
                <p className="text-slate-500">Elegí lo que necesitás y mirá el precio al instante.</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                <div className="space-y-6 lg:col-span-2">
                    <div>
                        <h2 className="mb-3 font-semibold">1. Servicios</h2>
                        <div className="grid gap-3 sm:grid-cols-2">
                            {servicios.map((s) => (
                                <OpcionServicio
                                    key={s.id}
                                    id={s.id}
                                    nombre={s.nombre}
                                    icono={s.icono}
                                    precio={s.precio}
                                    abonoMensual={s.abonoMensual}
                                    seleccionado={elegidos.includes(s.id)}
                                    onToggle={toggleServicio}
                                />
                            ))}
                        </div>
                    </div>

                    <div>
                        <h2 className="mb-3 font-semibold">2. Extras</h2>
                        <div className="grid gap-3 sm:grid-cols-2">
                            {extrasDisponibles.map((e) => (
                                <label
                                    key={e.id}
                                    className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-white p-3"
                                >
                                    <input
                                        type="checkbox"
                                        className="h-4 w-4 accent-indigo-600"
                                        checked={extras.includes(e.id)}
                                        onChange={() => toggleExtra(e.id)}
                                    />
                                    <span className="flex-1">{e.nombre}</span>
                                    <span className="text-sm text-slate-500">{formatearPrecio(e.precio)}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h2 className="mb-3 font-semibold">3. Detalles</h2>
                        <label className="mb-3 flex items-center gap-3">
                            <input
                                type="checkbox"
                                className="h-4 w-4 accent-indigo-600"
                                checked={urgente}
                                onChange={() => setUrgente(!urgente)}
                            />
                            Lo necesito urgente (+20%)
                        </label>
                        <textarea
                            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-200"
                            rows="3"
                            placeholder="Contanos sobre tu local o lo que necesitás"
                            value={comentario}
                            onChange={(e) => setComentario(e.target.value)}
                        />
                    </div>
                </div>

                <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">
                    <h2 className="mb-4 font-semibold">Tu presupuesto</h2>
                    {serviciosElegidos.length === 0 && (
                        <p className="text-sm text-slate-500">Todavía no elegiste servicios.</p>
                    )}
                    <ul className="space-y-1 text-sm">
                        {serviciosElegidos.map((s) => (
                            <li key={s.id} className="flex justify-between">
                                <span>{s.nombre}</span>
                                <span>{formatearPrecio(s.precio)}</span>
                            </li>
                        ))}
                        {extrasElegidos.map((e) => (
                            <li key={e.id} className="flex justify-between text-slate-500">
                                <span>{e.nombre}</span>
                                <span>{formatearPrecio(e.precio)}</span>
                            </li>
                        ))}
                        {urgente && (
                            <li className="flex justify-between text-amber-700">
                                <span>Recargo urgencia</span>
                                <span>{formatearPrecio(recargo)}</span>
                            </li>
                        )}
                    </ul>
                    <div className="mt-4 border-t border-slate-100 pt-4">
                        <p className="flex justify-between text-lg font-bold">
                            <span>Total</span>
                            <span className="text-indigo-700">{formatearPrecio(total)}</span>
                        </p>
                        <p className="text-sm text-slate-500">
                            + {formatearPrecio(abonoMensual)} / mes de mantenimiento
                        </p>
                    </div>
                    <button
                        onClick={enviar}
                        className="mt-4 w-full rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
                    >
                        Enviar solicitud
                    </button>
                </aside>
            </div>

            <div>
                <h2 className="mb-3 font-semibold">Mis solicitudes</h2>
                {misSolicitudes.length === 0 && (
                    <p className="text-sm text-slate-500">No enviaste solicitudes todavía.</p>
                )}
                <div className="space-y-3">
                    {misSolicitudes.map((s) => (
                        <div
                            key={s.id}
                            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4"
                        >
                            <div>
                                <p className="font-medium">{s.servicios.join(", ")}</p>
                                <p className="text-sm text-slate-500">
                                    {formatearFecha(s.fecha)} · {formatearPrecio(s.total)}
                                </p>
                            </div>
                            <Badge valor={s.estado} texto={s.estado} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
