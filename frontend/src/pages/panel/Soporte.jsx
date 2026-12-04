import { useState } from "react"
import { Link } from "react-router"
import { toast } from "react-toastify"
import { create, update } from "../../services/api"
import { useUsuario } from "../../contexts/session.context"
import { useColeccion } from "../../hooks/useColeccion"
import { hoy } from "../../utils/formato"
import TicketCard from "../../components/soporte/TicketCard"

const vacio = { proyectoId: "", asunto: "", descripcion: "", prioridad: "media" }

export default function Soporte() {
    const usuario = useUsuario()
    const { datos: tickets, setDatos: setTickets } = useColeccion("tickets")
    const { datos: proyectos } = useColeccion("proyectos")
    const [data, setData] = useState(vacio)

    const misProyectos = proyectos.filter((p) => p.clienteId === usuario.id)
    const misTickets = tickets.filter((t) => t.clienteId === usuario.id).sort((a, b) => b.id - a.id)

    const updateData = (e) => {
        const { name, value } = e.target
        setData({ ...data, [name]: value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const proyecto = misProyectos.find((p) => p.id == data.proyectoId)

        if (!proyecto || !data.asunto || !data.descripcion) {
            toast.error("Completá proyecto, asunto y descripción")
            return
        }

        create("tickets", {
            clienteId: usuario.id,
            clienteNombre: usuario.nombre,
            proyectoId: proyecto.id,
            proyectoNombre: proyecto.nombre,
            asunto: data.asunto,
            descripcion: data.descripcion,
            prioridad: data.prioridad,
            estado: "abierto",
            fecha: hoy(),
            respuestas: [],
        })
            .then((nuevo) => {
                setTickets([...tickets, nuevo])
                toast.success("Ticket enviado. Te respondemos a la brevedad")
                setData(vacio)
            })
            .catch((err) => console.log(err))
    }

    const responder = (ticket, texto) => {
        const respuestas = [...ticket.respuestas, { autor: usuario.nombre, texto, fecha: hoy() }]
        update("tickets", ticket.id, { respuestas })
            .then((actualizado) => {
                setTickets(tickets.map((t) => (t.id === actualizado.id ? actualizado : t)))
                toast.success("Respuesta enviada")
            })
            .catch((err) => console.log(err))
    }

    const claseInput =
        "w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-200"

    if (misProyectos.length === 0) {
        return (
            <section className="space-y-6">
                <h1 className="text-2xl font-bold">Soporte</h1>
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
                    <p className="text-slate-500">Para pedir soporte primero necesitás un proyecto con nosotros.</p>
                    <Link
                        to="/panel/cotizador"
                        className="mt-3 inline-block font-medium text-indigo-600 hover:underline"
                    >
                        Pedí tu presupuesto →
                    </Link>
                </div>
            </section>
        )
    }

    return (
        <section className="space-y-6">
            <h1 className="text-2xl font-bold">Soporte</h1>

            <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="mb-4 text-lg font-semibold">Nuevo pedido</h2>
                <div className="grid gap-4 sm:grid-cols-3">
                    <select className={claseInput} name="proyectoId" value={data.proyectoId} onChange={updateData}>
                        <option value="">¿Sobre qué proyecto?</option>
                        {misProyectos.map((p) => (
                            <option key={p.id} value={p.id}>
                                {p.nombre}
                            </option>
                        ))}
                    </select>
                    <input
                        className={claseInput}
                        name="asunto"
                        placeholder="Asunto"
                        value={data.asunto}
                        onChange={updateData}
                    />
                    <select className={claseInput} name="prioridad" value={data.prioridad} onChange={updateData}>
                        <option value="baja">Prioridad baja</option>
                        <option value="media">Prioridad media</option>
                        <option value="alta">Prioridad alta</option>
                    </select>
                    <textarea
                        className={claseInput + " sm:col-span-3"}
                        name="descripcion"
                        rows="3"
                        placeholder="Contanos qué necesitás cambiar o qué problema tenés"
                        value={data.descripcion}
                        onChange={updateData}
                    />
                </div>
                <button
                    className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
                    type="submit"
                >
                    Enviar pedido
                </button>
            </form>

            <h2 className="font-semibold">Mis pedidos</h2>
            {misTickets.length === 0 && <p className="text-slate-500">No hiciste pedidos todavía.</p>}
            <div className="space-y-4">
                {misTickets.map((t) => (
                    <TicketCard key={t.id} ticket={t} esEquipo={false} onResponder={responder} />
                ))}
            </div>
        </section>
    )
}
