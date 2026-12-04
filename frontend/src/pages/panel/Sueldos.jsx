import { useState } from "react"
import { toast } from "react-toastify"
import { create, update, remove } from "../../services/api"
import { useModal } from "../../contexts/modal.context"
import { useColeccion } from "../../hooks/useColeccion"
import { formatearPrecio, formatearPeriodo, hoy } from "../../utils/formato"
import { ROLES, ROLE_LABELS } from "../../utils/roles"
import AvisoDemo from "../../components/ui/AvisoDemo"
import Tarjeta from "../../components/ui/Tarjeta"
import Badge from "../../components/ui/Badge"

const vacio = { empleadoId: "", periodo: hoy().slice(0, 7), sueldoBase: "", extras: "0", descuentos: "0" }

export default function Sueldos() {
    const { openModal } = useModal()
    const { datos: sueldos, setDatos: setSueldos } = useColeccion("sueldos")
    const { datos: usuarios } = useColeccion("usuarios")
    const [data, setData] = useState(vacio)
    const [periodo, setPeriodo] = useState(hoy().slice(0, 7))

    const empleados = usuarios.filter((u) => u.rol !== ROLES.CLIENTE)
    const neto = (s) => s.sueldoBase + s.extras - s.descuentos

    const updateData = (e) => {
        const { name, value } = e.target
        setData({ ...data, [name]: value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const empleado = empleados.find((u) => u.id == data.empleadoId)

        if (!empleado || !data.periodo || data.sueldoBase === "") {
            toast.error("Elegí empleado, período y sueldo base")
            return
        }

        if (sueldos.find((s) => s.empleadoId === empleado.id && s.periodo === data.periodo)) {
            toast.error("Ese empleado ya tiene liquidación en ese período")
            return
        }

        create("sueldos", {
            empleadoId: empleado.id,
            empleadoNombre: empleado.nombre,
            periodo: data.periodo,
            sueldoBase: Number(data.sueldoBase),
            extras: Number(data.extras),
            descuentos: Number(data.descuentos),
            estado: "pendiente",
        })
            .then((nuevo) => {
                setSueldos([...sueldos, nuevo])
                setPeriodo(nuevo.periodo)
                toast.success("Liquidación cargada")
                setData(vacio)
            })
            .catch((err) => console.log(err))
    }

    const pagar = async (sueldo) => {
        const isConfirmed = await openModal({
            title: "Registrar pago",
            text: "¿Confirmás el pago de " + formatearPrecio(neto(sueldo)) + " a " + sueldo.empleadoNombre + "?",
        })
        if (isConfirmed) {
            update("sueldos", sueldo.id, { estado: "pagado" })
                .then((actualizado) => {
                    setSueldos(sueldos.map((s) => (s.id === actualizado.id ? actualizado : s)))
                    toast.success("Pago registrado")
                })
                .catch((err) => console.log(err))
        }
    }

    const handleDelete = async (sueldo) => {
        const isConfirmed = await openModal({ title: "Eliminar liquidación", text: "¿Seguro que querés eliminarla?" })
        if (isConfirmed) {
            remove("sueldos", sueldo.id)
                .then(() => {
                    setSueldos(sueldos.filter((s) => s.id !== sueldo.id))
                    toast.success("Liquidación eliminada")
                })
                .catch((err) => console.log(err))
        }
    }

    const delPeriodo = sueldos.filter((s) => s.periodo === periodo)
    const periodos = sueldos
        .map((s) => s.periodo)
        .filter((p, i, lista) => lista.indexOf(p) === i)
        .sort()
        .reverse()
    const totalNeto = delPeriodo.reduce((acc, s) => acc + neto(s), 0)
    const totalPendiente = delPeriodo.filter((s) => s.estado === "pendiente").reduce((acc, s) => acc + neto(s), 0)

    const claseInput =
        "w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-200"

    return (
        <section className="space-y-6">
            <h1 className="text-2xl font-bold">Sueldos</h1>
            <AvisoDemo />

            <div className="grid gap-4 sm:grid-cols-3">
                <Tarjeta
                    titulo={"Total " + formatearPeriodo(periodo)}
                    valor={formatearPrecio(totalNeto)}
                    detalle={delPeriodo.length + " liquidaciones"}
                />
                <Tarjeta titulo="Pendiente de pago" valor={formatearPrecio(totalPendiente)} color="text-amber-600" />
                <Tarjeta titulo="Pagado" valor={formatearPrecio(totalNeto - totalPendiente)} color="text-emerald-600" />
            </div>

            <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="mb-4 text-lg font-semibold">Nueva liquidación</h2>
                <div className="grid gap-4 sm:grid-cols-5">
                    <select className={claseInput} name="empleadoId" value={data.empleadoId} onChange={updateData}>
                        <option value="">Empleado</option>
                        {empleados.map((u) => (
                            <option key={u.id} value={u.id}>
                                {u.nombre} ({ROLE_LABELS[u.rol]})
                            </option>
                        ))}
                    </select>
                    <input
                        className={claseInput}
                        name="periodo"
                        type="month"
                        value={data.periodo}
                        onChange={updateData}
                    />
                    <input
                        className={claseInput}
                        name="sueldoBase"
                        type="number"
                        min="0"
                        placeholder="Sueldo base"
                        value={data.sueldoBase}
                        onChange={updateData}
                    />
                    <input
                        className={claseInput}
                        name="extras"
                        type="number"
                        min="0"
                        placeholder="Extras"
                        value={data.extras}
                        onChange={updateData}
                    />
                    <input
                        className={claseInput}
                        name="descuentos"
                        type="number"
                        min="0"
                        placeholder="Descuentos"
                        value={data.descuentos}
                        onChange={updateData}
                    />
                </div>
                <button
                    className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
                    type="submit"
                >
                    Cargar liquidación
                </button>
            </form>

            <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm text-slate-500">Período:</span>
                {periodos.map((p) => (
                    <button
                        key={p}
                        onClick={() => setPeriodo(p)}
                        className={
                            "rounded-full px-4 py-1 text-sm font-medium " +
                            (periodo === p
                                ? "bg-indigo-600 text-white"
                                : "bg-white text-slate-600 ring-1 ring-slate-200")
                        }
                    >
                        {formatearPeriodo(p)}
                    </button>
                ))}
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full min-w-200">
                    <thead className="bg-slate-100 text-left text-sm text-slate-700">
                        <tr>
                            <th className="p-3">Empleado</th>
                            <th className="p-3">Base</th>
                            <th className="p-3">Extras</th>
                            <th className="p-3">Descuentos</th>
                            <th className="p-3">Neto</th>
                            <th className="p-3">Estado</th>
                            <th className="p-3 text-right">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {delPeriodo.map((s) => (
                            <tr key={s.id} className="border-t border-slate-100">
                                <td className="p-3 font-medium">{s.empleadoNombre}</td>
                                <td className="p-3">{formatearPrecio(s.sueldoBase)}</td>
                                <td className="p-3 text-emerald-700">+ {formatearPrecio(s.extras)}</td>
                                <td className="p-3 text-red-700">- {formatearPrecio(s.descuentos)}</td>
                                <td className="p-3 font-bold">{formatearPrecio(neto(s))}</td>
                                <td className="p-3">
                                    <Badge valor={s.estado} texto={s.estado} />
                                </td>
                                <td className="p-3 text-right">
                                    {s.estado === "pendiente" && (
                                        <button
                                            onClick={() => pagar(s)}
                                            className="m-1 font-medium text-emerald-700 hover:text-emerald-900"
                                        >
                                            Pagar
                                        </button>
                                    )}
                                    <button
                                        onClick={() => handleDelete(s)}
                                        className="m-1 font-medium text-red-700 hover:text-red-900"
                                    >
                                        Eliminar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {delPeriodo.length === 0 && (
                    <p className="p-6 text-center text-slate-500">No hay liquidaciones en este período</p>
                )}
            </div>
        </section>
    )
}
