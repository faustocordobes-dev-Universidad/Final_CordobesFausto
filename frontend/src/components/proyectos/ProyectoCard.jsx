import { ETAPA_LABELS, progreso } from "../../utils/etapas"
import BarraProgreso from "../ui/BarraProgreso"

export default function ProyectoCard({
    nombre,
    clienteNombre,
    etapa,
    puedeRetroceder,
    puedeAvanzar,
    onRetroceder,
    onAvanzar,
}) {
    return (
        <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <h3 className="font-semibold">{nombre}</h3>
            <p className="text-xs text-slate-500">{clienteNombre}</p>
            <div className="my-3">
                <BarraProgreso porcentaje={progreso(etapa)} />
            </div>
            <div className="flex items-center justify-between">
                <button
                    disabled={!puedeRetroceder}
                    onClick={onRetroceder}
                    className="rounded-lg px-2 py-1 text-sm text-slate-600 hover:bg-slate-100 disabled:opacity-30"
                >
                    ←
                </button>
                <span className="text-xs text-slate-500">{ETAPA_LABELS[etapa]}</span>
                <button
                    disabled={!puedeAvanzar}
                    onClick={onAvanzar}
                    className="rounded-lg px-2 py-1 text-sm text-indigo-600 hover:bg-indigo-50 disabled:opacity-30"
                >
                    →
                </button>
            </div>
        </article>
    )
}
