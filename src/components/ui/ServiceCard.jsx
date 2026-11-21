import { formatearPrecio } from "../../utils/formato"

export default function ServiceCard({ nombre, descripcion, precio, abonoMensual, icono }) {
    return (
        <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <span className="text-4xl">{icono}</span>
            <h3 className="mt-3 text-xl font-semibold text-slate-800">{nombre}</h3>
            <p className="mt-2 flex-1 text-sm text-slate-500">{descripcion}</p>
            <div className="mt-4 border-t border-slate-100 pt-4">
                <p className="text-sm text-slate-500">Desde</p>
                <p className="text-2xl font-bold text-indigo-600">{formatearPrecio(precio)}</p>
                <p className="text-xs text-slate-400">+ {formatearPrecio(abonoMensual)} / mes de mantenimiento</p>
            </div>
        </article>
    )
}
