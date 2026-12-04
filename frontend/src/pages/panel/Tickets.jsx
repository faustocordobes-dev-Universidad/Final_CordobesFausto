import { useState } from "react"
import { toast } from "react-toastify"
import { update } from "../../services/api"
import { useUsuario } from "../../contexts/session.context"
import { useColeccion } from "../../hooks/useColeccion"
import { ROLES } from "../../utils/roles"
import { hoy } from "../../utils/formato"
import TicketCard from "../../components/soporte/TicketCard"

const filtros = ["todos", "abierto", "en curso", "resuelto"]
const orden = { alta: 0, media: 1, baja: 2 }

export default function Tickets() {
    const usuario = useUsuario()
    const { datos: tickets, setDatos: setTickets } = useColeccion("tickets")
    const { datos: proyectos } = useColeccion("proyectos")
    const [filtro, setFiltro] = useState("todos")

    const misProyectosIds = proyectos.filter((p) => p.devId === usuario.id).map((p) => p.id)

    const visibles = tickets.filter((t) => usuario.rol === ROLES.ADMIN || misProyectosIds.includes(t.proyectoId))

    const guardar = (ticket, cambios, mensaje) => {
        update("tickets", ticket.id, cambios)
            .then((actualizado) => {
                setTickets(tickets.map((t) => (t.id === actualizado.id ? actualizado : t)))
                toast.success(mensaje)
            })
            .catch((err) => console.log(err))
    }

    const responder = (ticket, texto) => {
        const respuestas = [...ticket.respuestas, { autor: usuario.nombre, texto, fecha: hoy() }]
        const cambios = ticket.estado === "abierto" ? { respuestas, estado: "en curso" } : { respuestas }
        guardar(ticket, cambios, "Respuesta enviada")
    }

    const cambiarEstado = (ticket, estado) => {
        guardar(ticket, { estado }, "Ticket " + estado)
    }

    const filtrados = visibles
        .filter((t) => filtro === "todos" || t.estado === filtro)
        .sort((a, b) => orden[a.prioridad] - orden[b.prioridad])

    return (
        <section className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold">Tickets de soporte</h1>
                <p className="text-slate-500">
                    {usuario.rol === ROLES.ADMIN
                        ? "Todos los pedidos de los clientes"
                        : "Pedidos de los clientes de tus proyectos"}{" "}
                    · ordenados por prioridad
                </p>
            </div>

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
                        {f} ({f === "todos" ? visibles.length : visibles.filter((t) => t.estado === f).length})
                    </button>
                ))}
            </div>

            {filtrados.length === 0 && <p className="text-slate-500">No hay tickets.</p>}
            <div className="space-y-4">
                {filtrados.map((t) => (
                    <TicketCard
                        key={t.id}
                        ticket={t}
                        esEquipo={true}
                        onResponder={responder}
                        onCambiarEstado={cambiarEstado}
                    />
                ))}
            </div>
        </section>
    )
}
