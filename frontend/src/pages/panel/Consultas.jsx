import { toast } from "react-toastify"
import { create, update, remove } from "../../services/api"
import { useModal } from "../../contexts/modal.context"
import { useColeccion } from "../../hooks/useColeccion"
import { formatearFecha, hoy } from "../../utils/formato"

export default function Consultas() {
    const { openModal } = useModal()
    const { datos: consultas, setDatos: setConsultas, cargando } = useColeccion("consultas")

    const marcarLeida = (consulta) => {
        update("consultas", consulta.id, { leida: !consulta.leida })
            .then((actualizada) => setConsultas(consultas.map((c) => (c.id === actualizada.id ? actualizada : c))))
            .catch((err) => console.log(err))
    }

    const pasarAProspecto = (consulta) => {
        create("prospectos", {
            local: consulta.nombre,
            rubro: "Sin definir",
            contacto: consulta.email,
            telefono: "",
            estado: "nuevo",
            proximoSeguimiento: hoy(),
            notas: consulta.mensaje,
        })
            .then(() => update("consultas", consulta.id, { leida: true }))
            .then((actualizada) => {
                setConsultas(consultas.map((c) => (c.id === actualizada.id ? actualizada : c)))
                toast.success("Consulta agregada a prospectos")
            })
            .catch((err) => console.log(err))
    }

    const handleDelete = async (consulta) => {
        const isConfirmed = await openModal({
            title: "Eliminar consulta",
            text: "¿Seguro que querés eliminar la consulta de " + consulta.nombre + "?",
        })
        if (isConfirmed) {
            remove("consultas", consulta.id)
                .then(() => {
                    setConsultas(consultas.filter((c) => c.id !== consulta.id))
                    toast.success("Consulta eliminada")
                })
                .catch((err) => console.log(err))
        }
    }

    const sinLeer = consultas.filter((c) => !c.leida).length
    const ordenadas = [...consultas].sort((a, b) => (a.leida === b.leida ? b.id - a.id : a.leida ? 1 : -1))

    return (
        <section className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold">Consultas web</h1>
                <p className="text-slate-500">
                    Mensajes que llegan desde el formulario de Contacto · {sinLeer} sin leer
                </p>
            </div>

            {cargando && <p className="text-slate-500">Cargando...</p>}
            {!cargando && consultas.length === 0 && <p className="text-slate-500">No hay consultas.</p>}

            <div className="space-y-3">
                {ordenadas.map((c) => (
                    <article
                        key={c.id}
                        className={
                            "rounded-2xl border bg-white p-5 shadow-sm " +
                            (c.leida ? "border-slate-200 opacity-70" : "border-indigo-300")
                        }
                    >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                                <h2 className="font-semibold">
                                    {!c.leida && (
                                        <span className="mr-2 inline-block h-2 w-2 rounded-full bg-indigo-600"></span>
                                    )}
                                    {c.nombre}
                                </h2>
                                <p className="text-sm text-slate-500">{c.email}</p>
                            </div>
                            <p className="text-xs text-slate-400">{formatearFecha(c.fecha)}</p>
                        </div>
                        <p className="mt-3 text-slate-700">{c.mensaje}</p>
                        <div className="mt-4 flex flex-wrap gap-3 border-t border-slate-100 pt-3 text-sm">
                            <button
                                onClick={() => marcarLeida(c)}
                                className="font-medium text-slate-600 hover:text-slate-900"
                            >
                                {c.leida ? "Marcar como no leída" : "Marcar como leída"}
                            </button>
                            <button
                                onClick={() => pasarAProspecto(c)}
                                className="font-medium text-indigo-600 hover:text-indigo-800"
                            >
                                Pasar a prospecto
                            </button>
                            <button
                                onClick={() => handleDelete(c)}
                                className="font-medium text-red-700 hover:text-red-900"
                            >
                                Eliminar
                            </button>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}
