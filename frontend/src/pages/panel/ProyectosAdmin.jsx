import { useState } from "react"
import { toast } from "react-toastify"
import { update, remove } from "../../services/api"
import { useModal } from "../../contexts/modal.context"
import { useColeccion } from "../../hooks/useColeccion"
import { ETAPAS, ETAPA_LABELS, progreso } from "../../utils/etapas"
import { formatearPrecio } from "../../utils/formato"
import { ROLES } from "../../utils/roles"
import Buscador from "../../components/ui/Buscador"
import BarraProgreso from "../../components/ui/BarraProgreso"

export default function ProyectosAdmin() {
    const { openModal } = useModal()
    const { datos: proyectos, setDatos: setProyectos } = useColeccion("proyectos")
    const { datos: usuarios } = useColeccion("usuarios")
    const [search, setSearch] = useState("")

    const desarrolladores = usuarios.filter((u) => u.rol === ROLES.DESARROLLADOR)

    const guardar = (id, cambios, mensaje) => {
        update("proyectos", id, cambios)
            .then((actualizado) => {
                setProyectos(proyectos.map((p) => (p.id === actualizado.id ? actualizado : p)))
                toast.success(mensaje)
            })
            .catch((err) => console.log(err))
    }

    const asignar = (proyecto, devId) => {
        const dev = desarrolladores.find((d) => d.id == devId)
        guardar(
            proyecto.id,
            { devId: dev ? dev.id : null, devNombre: dev ? dev.nombre : "" },
            "Desarrollador actualizado",
        )
    }

    const handleDelete = async (proyecto) => {
        const isConfirmed = await openModal({
            title: "Eliminar proyecto",
            text: "¿Seguro que querés eliminar " + proyecto.nombre + "?",
        })
        if (isConfirmed) {
            remove("proyectos", proyecto.id)
                .then(() => {
                    setProyectos(proyectos.filter((p) => p.id !== proyecto.id))
                    toast.success("Proyecto eliminado")
                })
                .catch((err) => console.log(err))
        }
    }

    const filtrados = proyectos.filter(
        (p) =>
            p.nombre.toLowerCase().includes(search.toLowerCase()) ||
            p.clienteNombre.toLowerCase().includes(search.toLowerCase()),
    )

    return (
        <section className="space-y-6">
            <h1 className="text-2xl font-bold">Proyectos</h1>

            <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-slate-500">{filtrados.length} proyectos</p>
                <Buscador placeholder="Buscar por proyecto o cliente" onChange={setSearch} />
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full min-w-200">
                    <thead className="bg-slate-100 text-left text-sm text-slate-700">
                        <tr>
                            <th className="p-3">Proyecto</th>
                            <th className="p-3">Desarrollador</th>
                            <th className="p-3">Etapa</th>
                            <th className="p-3">Total</th>
                            <th className="p-3 text-right">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtrados.map((p) => (
                            <tr key={p.id} className="border-t border-slate-100">
                                <td className="p-3">
                                    <p className="font-medium">{p.nombre}</p>
                                    <p className="text-xs text-slate-500">{p.clienteNombre}</p>
                                    <div className="mt-2 w-40">
                                        <BarraProgreso porcentaje={progreso(p.etapa)} />
                                    </div>
                                </td>
                                <td className="p-3">
                                    <select
                                        className="rounded-lg border border-slate-300 px-2 py-1 text-sm"
                                        value={p.devId ?? ""}
                                        onChange={(e) => asignar(p, e.target.value)}
                                    >
                                        <option value="">Sin asignar</option>
                                        {desarrolladores.map((d) => (
                                            <option key={d.id} value={d.id}>
                                                {d.nombre}
                                            </option>
                                        ))}
                                    </select>
                                </td>
                                <td className="p-3">
                                    <select
                                        className="rounded-lg border border-slate-300 px-2 py-1 text-sm"
                                        value={p.etapa}
                                        onChange={(e) => guardar(p.id, { etapa: e.target.value }, "Etapa actualizada")}
                                    >
                                        {ETAPAS.map((etapa) => (
                                            <option key={etapa} value={etapa}>
                                                {ETAPA_LABELS[etapa]}
                                            </option>
                                        ))}
                                    </select>
                                </td>
                                <td className="p-3">{formatearPrecio(p.total)}</td>
                                <td className="p-3 text-right">
                                    <button
                                        onClick={() => handleDelete(p)}
                                        className="font-medium text-red-700 hover:text-red-900"
                                    >
                                        Eliminar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filtrados.length === 0 && (
                    <p className="p-6 text-center text-slate-500">No se encontraron proyectos</p>
                )}
            </div>
        </section>
    )
}
