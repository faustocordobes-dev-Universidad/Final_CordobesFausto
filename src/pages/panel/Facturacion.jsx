import { useState } from "react"
import { toast } from "react-toastify"
import { create, update, remove } from "../../services/api"
import { useModal } from "../../contexts/modal.context"
import { useColeccion } from "../../hooks/useColeccion"
import { formatearPrecio, formatearFecha, diasHasta, hoy } from "../../utils/formato"
import AvisoDemo from "../../components/ui/AvisoDemo"
import Tarjeta from "../../components/ui/Tarjeta"
import Badge from "../../components/ui/Badge"
import Buscador from "../../components/ui/Buscador"

const vacio = { proyectoId: "", concepto: "", monto: "", vencimiento: "" }

export default function Facturacion() {
    const { openModal } = useModal()
    const { datos: facturas, setDatos: setFacturas } = useColeccion("facturas")
    const { datos: proyectos } = useColeccion("proyectos")
    const [data, setData] = useState(vacio)
    const [search, setSearch] = useState("")

    const estadoReal = (f) => (f.estado === "pendiente" && diasHasta(f.vencimiento) < 0 ? "vencida" : f.estado)

    const updateData = (e) => {
        const { name, value } = e.target
        if (name === "proyectoId") {
            const proyecto = proyectos.find((p) => p.id == value)
            setData({
                ...data,
                proyectoId: value,
                concepto: proyecto ? proyecto.nombre : "",
                monto: proyecto ? proyecto.total : "",
            })
            return
        }
        setData({ ...data, [name]: value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const proyecto = proyectos.find((p) => p.id == data.proyectoId)

        if (!proyecto || !data.concepto || data.monto === "" || !data.vencimiento) {
            toast.error("Completá proyecto, concepto, monto y vencimiento")
            return
        }

        const ultimo = facturas.length > 0 ? Math.max(...facturas.map((f) => Number(f.numero.split("-")[1]))) : 0
        const numero = "0001-" + ("00000000" + (ultimo + 1)).slice(-8)

        create("facturas", {
            numero,
            clienteNombre: proyecto.clienteNombre,
            concepto: data.concepto,
            monto: Number(data.monto),
            fecha: hoy(),
            vencimiento: data.vencimiento,
            estado: "pendiente",
        })
            .then((nueva) => {
                setFacturas([...facturas, nueva])
                toast.success("Factura " + numero + " emitida")
                setData(vacio)
            })
            .catch((err) => console.log(err))
    }

    const cobrar = async (factura) => {
        const isConfirmed = await openModal({
            title: "Registrar cobro",
            text:
                "¿Confirmás el cobro de la factura " + factura.numero + " por " + formatearPrecio(factura.monto) + "?",
        })
        if (isConfirmed) {
            update("facturas", factura.id, { estado: "cobrada" })
                .then((actualizada) => {
                    setFacturas(facturas.map((f) => (f.id === actualizada.id ? actualizada : f)))
                    toast.success("Cobro registrado")
                })
                .catch((err) => console.log(err))
        }
    }

    const handleDelete = async (factura) => {
        const isConfirmed = await openModal({
            title: "Anular factura",
            text: "¿Seguro que querés anular la factura " + factura.numero + "?",
        })
        if (isConfirmed) {
            remove("facturas", factura.id)
                .then(() => {
                    setFacturas(facturas.filter((f) => f.id !== factura.id))
                    toast.success("Factura anulada")
                })
                .catch((err) => console.log(err))
        }
    }

    const cobrado = facturas.filter((f) => f.estado === "cobrada").reduce((acc, f) => acc + f.monto, 0)
    const pendiente = facturas.filter((f) => estadoReal(f) === "pendiente").reduce((acc, f) => acc + f.monto, 0)
    const vencido = facturas.filter((f) => estadoReal(f) === "vencida").reduce((acc, f) => acc + f.monto, 0)

    const filtradas = facturas
        .filter((f) => f.clienteNombre.toLowerCase().includes(search.toLowerCase()) || f.numero.includes(search))
        .sort((a, b) => b.id - a.id)

    const claseInput =
        "w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-200"

    return (
        <section className="space-y-6">
            <h1 className="text-2xl font-bold">Facturación</h1>
            <AvisoDemo />

            <div className="grid gap-4 sm:grid-cols-3">
                <Tarjeta titulo="Cobrado" valor={formatearPrecio(cobrado)} color="text-emerald-600" />
                <Tarjeta titulo="Pendiente de cobro" valor={formatearPrecio(pendiente)} color="text-amber-600" />
                <Tarjeta titulo="Vencido" valor={formatearPrecio(vencido)} color="text-red-600" />
            </div>

            <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="mb-4 text-lg font-semibold">Emitir factura</h2>
                <div className="grid gap-4 sm:grid-cols-4">
                    <select className={claseInput} name="proyectoId" value={data.proyectoId} onChange={updateData}>
                        <option value="">Proyecto</option>
                        {proyectos.map((p) => (
                            <option key={p.id} value={p.id}>
                                {p.nombre}
                            </option>
                        ))}
                    </select>
                    <input
                        className={claseInput}
                        name="concepto"
                        placeholder="Concepto"
                        value={data.concepto}
                        onChange={updateData}
                    />
                    <input
                        className={claseInput}
                        name="monto"
                        type="number"
                        min="0"
                        placeholder="Monto"
                        value={data.monto}
                        onChange={updateData}
                    />
                    <input
                        className={claseInput}
                        name="vencimiento"
                        type="date"
                        value={data.vencimiento}
                        onChange={updateData}
                    />
                </div>
                <button
                    className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
                    type="submit"
                >
                    Emitir
                </button>
            </form>

            <div className="flex justify-end">
                <Buscador placeholder="Buscar cliente o número" onChange={setSearch} />
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full min-w-200">
                    <thead className="bg-slate-100 text-left text-sm text-slate-700">
                        <tr>
                            <th className="p-3">Número</th>
                            <th className="p-3">Cliente / Concepto</th>
                            <th className="p-3">Monto</th>
                            <th className="p-3">Vencimiento</th>
                            <th className="p-3">Estado</th>
                            <th className="p-3 text-right">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtradas.map((f) => (
                            <tr key={f.id} className="border-t border-slate-100">
                                <td className="p-3 font-mono text-sm">{f.numero}</td>
                                <td className="p-3">
                                    <p className="font-medium">{f.clienteNombre}</p>
                                    <p className="text-xs text-slate-500">{f.concepto}</p>
                                </td>
                                <td className="p-3 font-bold">{formatearPrecio(f.monto)}</td>
                                <td className="p-3">{formatearFecha(f.vencimiento)}</td>
                                <td className="p-3">
                                    <Badge valor={estadoReal(f)} texto={estadoReal(f)} />
                                </td>
                                <td className="p-3 text-right">
                                    {f.estado === "pendiente" && (
                                        <button
                                            onClick={() => cobrar(f)}
                                            className="m-1 font-medium text-emerald-700 hover:text-emerald-900"
                                        >
                                            Cobrar
                                        </button>
                                    )}
                                    <button
                                        onClick={() => handleDelete(f)}
                                        className="m-1 font-medium text-red-700 hover:text-red-900"
                                    >
                                        Anular
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filtradas.length === 0 && <p className="p-6 text-center text-slate-500">No hay facturas</p>}
            </div>
        </section>
    )
}
