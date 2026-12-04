import { useState } from "react"
import { formatearFecha } from "../../utils/formato"
import Badge from "../ui/Badge"

export default function TicketCard({ ticket, esEquipo, onResponder, onCambiarEstado }) {
    const [respuesta, setRespuesta] = useState("")
    const [abierto, setAbierto] = useState(false)

    const enviar = (e) => {
        e.preventDefault()
        if (!respuesta) return
        onResponder(ticket, respuesta)
        setRespuesta("")
    }

    return (
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                    <h2 className="font-semibold">{ticket.asunto}</h2>
                    <p className="text-xs text-slate-500">
                        {ticket.proyectoNombre} · {formatearFecha(ticket.fecha)}
                        {esEquipo && " · " + ticket.clienteNombre}
                    </p>
                </div>
                <div className="flex gap-2">
                    <Badge valor={ticket.prioridad} texto={"prioridad " + ticket.prioridad} />
                    <Badge valor={ticket.estado} texto={ticket.estado} />
                </div>
            </div>

            <p className="mt-3 text-slate-700">{ticket.descripcion}</p>

            <button
                onClick={() => setAbierto(!abierto)}
                className="mt-3 text-sm font-medium text-indigo-600 hover:underline"
            >
                {abierto ? "Ocultar respuestas" : "Ver respuestas (" + ticket.respuestas.length + ")"}
            </button>

            {abierto && (
                <div className="mt-3 space-y-2">
                    {ticket.respuestas.map((r, i) => (
                        <div key={i} className="rounded-lg bg-slate-50 p-3 text-sm">
                            <p className="font-medium">
                                {r.autor}{" "}
                                <span className="font-normal text-slate-400">· {formatearFecha(r.fecha)}</span>
                            </p>
                            <p className="text-slate-700">{r.texto}</p>
                        </div>
                    ))}
                    {ticket.estado !== "resuelto" && (
                        <form onSubmit={enviar} className="flex gap-2">
                            <input
                                className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-200"
                                placeholder="Escribí una respuesta"
                                value={respuesta}
                                onChange={(e) => setRespuesta(e.target.value)}
                            />
                            <button
                                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                                type="submit"
                            >
                                Responder
                            </button>
                        </form>
                    )}
                </div>
            )}

            {esEquipo && (
                <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-3 text-sm">
                    {ticket.estado === "abierto" && (
                        <button
                            onClick={() => onCambiarEstado(ticket, "en curso")}
                            className="font-medium text-sky-700 hover:text-sky-900"
                        >
                            Tomar ticket
                        </button>
                    )}
                    {ticket.estado !== "resuelto" && (
                        <button
                            onClick={() => onCambiarEstado(ticket, "resuelto")}
                            className="font-medium text-emerald-700 hover:text-emerald-900"
                        >
                            Marcar resuelto
                        </button>
                    )}
                    {ticket.estado === "resuelto" && (
                        <button
                            onClick={() => onCambiarEstado(ticket, "abierto")}
                            className="font-medium text-amber-700 hover:text-amber-900"
                        >
                            Reabrir
                        </button>
                    )}
                </div>
            )}
        </article>
    )
}
