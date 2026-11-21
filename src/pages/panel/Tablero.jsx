import { toast } from "react-toastify"
import { update } from "../../services/api"
import { useUsuario } from "../../contexts/session.context"
import { useColeccion } from "../../hooks/useColeccion"
import { ETAPAS, ETAPA_LABELS } from "../../utils/etapas"
import ProyectoCard from "../../components/proyectos/ProyectoCard"

export default function Tablero() {
    const usuario = useUsuario()
    const { datos: proyectos, setDatos: setProyectos, cargando } = useColeccion("proyectos")

    const misProyectos = proyectos.filter((p) => p.devId === usuario.id)

    const mover = (proyecto, direccion) => {
        const nuevaEtapa = ETAPAS[ETAPAS.indexOf(proyecto.etapa) + direccion]
        update("proyectos", proyecto.id, { etapa: nuevaEtapa })
            .then((actualizado) => {
                setProyectos(proyectos.map((p) => (p.id === actualizado.id ? actualizado : p)))
                toast.success(proyecto.nombre + " → " + ETAPA_LABELS[nuevaEtapa])
            })
            .catch((err) => console.log(err))
    }

    return (
        <section className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold">Mis proyectos</h1>
                <p className="text-slate-500">Mové cada proyecto de etapa con las flechas.</p>
            </div>

            {cargando && <p className="text-slate-500">Cargando...</p>}
            {!cargando && misProyectos.length === 0 && <p className="text-slate-500">No tenés proyectos asignados.</p>}

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {ETAPAS.map((etapa, i) => (
                    <div key={etapa} className="rounded-2xl bg-slate-100 p-3">
                        <h2 className="mb-3 flex justify-between px-1 font-semibold text-slate-700">
                            {ETAPA_LABELS[etapa]}
                            <span className="text-sm text-slate-400">
                                {misProyectos.filter((p) => p.etapa === etapa).length}
                            </span>
                        </h2>
                        <div className="space-y-3">
                            {misProyectos
                                .filter((p) => p.etapa === etapa)
                                .map((p) => (
                                    <ProyectoCard
                                        key={p.id}
                                        nombre={p.nombre}
                                        clienteNombre={p.clienteNombre}
                                        etapa={p.etapa}
                                        puedeRetroceder={i > 0}
                                        puedeAvanzar={i < ETAPAS.length - 1}
                                        onRetroceder={() => mover(p, -1)}
                                        onAvanzar={() => mover(p, 1)}
                                    />
                                ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
