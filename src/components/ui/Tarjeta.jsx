export default function Tarjeta({ titulo, valor, detalle, color }) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">{titulo}</p>
            <p className={"mt-1 text-2xl font-bold " + (color ?? "text-slate-800")}>{valor}</p>
            {detalle && <p className="text-xs text-slate-400">{detalle}</p>}
        </div>
    )
}
