const colores = {
    pendiente: "bg-amber-100 text-amber-700",
    aprobada: "bg-emerald-100 text-emerald-700",
    rechazada: "bg-red-100 text-red-700",
    diseno: "bg-pink-100 text-pink-700",
    desarrollo: "bg-sky-100 text-sky-700",
    revision: "bg-violet-100 text-violet-700",
    entregado: "bg-emerald-100 text-emerald-700",
    nuevo: "bg-slate-100 text-slate-700",
    contactado: "bg-sky-100 text-sky-700",
    interesado: "bg-amber-100 text-amber-700",
    cerrado: "bg-emerald-100 text-emerald-700",
    perdido: "bg-red-100 text-red-700",
    pagado: "bg-emerald-100 text-emerald-700",
    cobrada: "bg-emerald-100 text-emerald-700",
    vencida: "bg-red-100 text-red-700",
    vencido: "bg-red-100 text-red-700",
    abierto: "bg-amber-100 text-amber-700",
    "en curso": "bg-sky-100 text-sky-700",
    resuelto: "bg-emerald-100 text-emerald-700",
    baja: "bg-slate-100 text-slate-700",
    media: "bg-amber-100 text-amber-700",
    alta: "bg-red-100 text-red-700",
}

export default function Badge({ valor, texto }) {
    return (
        <span
            className={
                "rounded-full px-3 py-1 text-xs font-medium " + (colores[valor] ?? "bg-slate-100 text-slate-700")
            }
        >
            {texto}
        </span>
    )
}
