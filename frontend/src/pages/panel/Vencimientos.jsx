import { useState } from "react"
import { toast } from "react-toastify"
import { create, update, remove } from "../../services/api"
import { useModal } from "../../contexts/modal.context"
import { useColeccion } from "../../hooks/useColeccion"
import { formatearPrecio, formatearFecha, diasHasta } from "../../utils/formato"
import AvisoDemo from "../../components/ui/AvisoDemo"
import Badge from "../../components/ui/Badge"

const organismos = ["ARCA", "Rentas provincial", "Municipalidad", "Otro"]
const vacio = { titulo: "", organismo: "ARCA", fecha: "", monto: "" }

export default function Vencimientos() {
    const { openModal } = useModal()
    const { datos: vencimientos, setDatos: setVencimientos } = useColeccion("vencimientos")
    const [data, setData] = useState(vacio)
    const [verPagados, setVerPagados] = useState(false)

    const updateData = (e) => {
        const { name, value } = e.target
        setData({ ...data, [name]: value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!data.titulo || !data.fecha || data.monto === "") {
            toast.error("Completá título, fecha y monto")
            return
        }
        create("vencimientos", { ...data, monto: Number(data.monto), estado: "pendiente" })
            .then((nuevo) => {
                setVencimientos([...vencimientos, nuevo])
                toast.success("Vencimiento agendado")
                setData(vacio)
            })
            .catch((err) => console.log(err))
    }

    const marcarPagado = async (v) => {
        const isConfirmed = await openModal({
            title: "Marcar como pagado",
            text: "¿Confirmás que " + v.titulo + " ya está pagado?",
        })
        if (isConfirmed) {
            update("vencimientos", v.id, { estado: "pagado" })
                .then((actualizado) => {
                    setVencimientos(vencimientos.map((x) => (x.id === actualizado.id ? actualizado : x)))
                    toast.success("Marcado como pagado")
                })
                .catch((err) => console.log(err))
        }
    }

    const handleDelete = async (v) => {
        const isConfirmed = await openModal({
            title: "Eliminar vencimiento",
            text: "¿Seguro que querés eliminar " + v.titulo + "?",
        })
        if (isConfirmed) {
            remove("vencimientos", v.id)
                .then(() => {
                    setVencimientos(vencimientos.filter((x) => x.id !== v.id))
                    toast.success("Vencimiento eliminado")
                })
                .catch((err) => console.log(err))
        }
    }

    const estado = (v) => (v.estado === "pendiente" && diasHasta(v.fecha) < 0 ? "vencido" : v.estado)

    const textoDias = (v) => {
        const dias = diasHasta(v.fecha)
        if (v.estado === "pagado") return "Pagado"
        if (dias < 0) return "Venció hace " + Math.abs(dias) + " día(s)"
        if (dias === 0) return "Vence hoy"
        return "Faltan " + dias + " día(s)"
    }

    const colorDias = (v) => {
        const dias = diasHasta(v.fecha)
        if (v.estado === "pagado") return "border-l-emerald-500"
        if (dias < 0) return "border-l-red-500"
        if (dias <= 7) return "border-l-amber-500"
        return "border-l-slate-300"
    }

    const lista = vencimientos
        .filter((v) => verPagados || v.estado === "pendiente")
        .sort((a, b) => a.fecha.localeCompare(b.fecha))
    const proximos7 = vencimientos.filter(
        (v) => v.estado === "pendiente" && diasHasta(v.fecha) >= 0 && diasHasta(v.fecha) <= 7,
    )

    const claseInput =
        "w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-200"

    return (
        <section className="space-y-6">
            <h1 className="text-2xl font-bold">Vencimientos ARCA y otros</h1>
            <AvisoDemo />

            {proximos7.length > 0 && (
                <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-2 text-sm text-amber-800">
                    📌 En los próximos 7 días vence: {proximos7.map((v) => v.titulo).join(", ")}
                </p>
            )}

            <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="mb-4 text-lg font-semibold">Agendar vencimiento</h2>
                <div className="grid gap-4 sm:grid-cols-4">
                    <input
                        className={claseInput}
                        name="titulo"
                        placeholder="Ej: Cuota monotributo"
                        value={data.titulo}
                        onChange={updateData}
                    />
                    <select className={claseInput} name="organismo" value={data.organismo} onChange={updateData}>
                        {organismos.map((o) => (
                            <option key={o} value={o}>
                                {o}
                            </option>
                        ))}
                    </select>
                    <input className={claseInput} name="fecha" type="date" value={data.fecha} onChange={updateData} />
                    <input
                        className={claseInput}
                        name="monto"
                        type="number"
                        min="0"
                        placeholder="Monto estimado"
                        value={data.monto}
                        onChange={updateData}
                    />
                </div>
                <button
                    className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
                    type="submit"
                >
                    Agendar
                </button>
            </form>

            <label className="flex items-center gap-2 text-sm text-slate-600">
                <input
                    type="checkbox"
                    className="h-4 w-4 accent-indigo-600"
                    checked={verPagados}
                    onChange={() => setVerPagados(!verPagados)}
                />
                Mostrar también los pagados
            </label>

            <div className="space-y-3">
                {lista.map((v) => (
                    <article
                        key={v.id}
                        className={
                            "flex flex-wrap items-center gap-4 rounded-xl border border-l-4 border-slate-200 bg-white p-4 shadow-sm " +
                            colorDias(v)
                        }
                    >
                        <div className="w-20 text-center">
                            <p className="text-2xl font-bold">{v.fecha.slice(8, 10)}</p>
                            <p className="text-xs text-slate-500">{formatearFecha(v.fecha).slice(3)}</p>
                        </div>
                        <div className="flex-1">
                            <h2 className="font-semibold">{v.titulo}</h2>
                            <p className="text-sm text-slate-500">
                                {v.organismo} · {formatearPrecio(v.monto)}
                            </p>
                        </div>
                        <div className="text-right">
                            <Badge valor={estado(v)} texto={textoDias(v)} />
                            <div className="mt-2 flex justify-end gap-3 text-sm">
                                {v.estado === "pendiente" && (
                                    <button
                                        onClick={() => marcarPagado(v)}
                                        className="font-medium text-emerald-700 hover:text-emerald-900"
                                    >
                                        Marcar pagado
                                    </button>
                                )}
                                <button
                                    onClick={() => handleDelete(v)}
                                    className="font-medium text-red-700 hover:text-red-900"
                                >
                                    Eliminar
                                </button>
                            </div>
                        </div>
                    </article>
                ))}
                {lista.length === 0 && <p className="text-center text-slate-500">No hay vencimientos pendientes 🎉</p>}
            </div>
        </section>
    )
}
