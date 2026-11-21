import { useState } from "react"
import { toast } from "react-toastify"
import { create, update, remove } from "../../services/api"
import { useModal } from "../../contexts/modal.context"
import { useColeccion } from "../../hooks/useColeccion"
import { formatearFecha, diasHasta, hoy } from "../../utils/formato"
import { ROLES } from "../../utils/roles"
import ProspectoForm, { estadosProspecto } from "../../components/comercial/ProspectoForm"
import Buscador from "../../components/ui/Buscador"
import Badge from "../../components/ui/Badge"

const vacio = {
    local: "",
    rubro: "",
    contacto: "",
    telefono: "",
    estado: "nuevo",
    proximoSeguimiento: hoy(),
    notas: "",
}

export default function Prospectos() {
    const { openModal } = useModal()
    const { datos: prospectos, setDatos: setProspectos } = useColeccion("prospectos")
    const { datos: usuarios, setDatos: setUsuarios } = useColeccion("usuarios")
    const [data, setData] = useState(vacio)
    const [selected, setSelected] = useState(null)
    const [search, setSearch] = useState("")
    const [filtro, setFiltro] = useState("todos")

    const updateData = (e) => {
        const { name, value } = e.target
        setData({ ...data, [name]: value })
    }

    const cancelar = () => {
        setSelected(null)
        setData(vacio)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!data.local || !data.rubro || !data.contacto) {
            toast.error("Completá local, rubro y email")
            return
        }

        if (selected) {
            update("prospectos", selected.id, data)
                .then((actualizado) => {
                    setProspectos(prospectos.map((p) => (p.id === actualizado.id ? actualizado : p)))
                    toast.success("Prospecto actualizado")
                    cancelar()
                })
                .catch((err) => console.log(err))
            return
        }

        create("prospectos", data)
            .then((nuevo) => {
                setProspectos([...prospectos, nuevo])
                toast.success("Prospecto agregado")
                cancelar()
            })
            .catch((err) => console.log(err))
    }

    const handleEdit = (prospecto) => {
        setSelected(prospecto)
        setData({
            local: prospecto.local,
            rubro: prospecto.rubro,
            contacto: prospecto.contacto,
            telefono: prospecto.telefono,
            estado: prospecto.estado,
            proximoSeguimiento: prospecto.proximoSeguimiento,
            notas: prospecto.notas,
        })
    }

    const handleDelete = async (prospecto) => {
        const isConfirmed = await openModal({
            title: "Eliminar prospecto",
            text: "¿Seguro que querés eliminar a " + prospecto.local + "?",
        })
        if (isConfirmed) {
            remove("prospectos", prospecto.id)
                .then(() => {
                    setProspectos(prospectos.filter((p) => p.id !== prospecto.id))
                    toast.success("Prospecto eliminado")
                })
                .catch((err) => console.log(err))
        }
    }

    const convertirEnCliente = async (prospecto) => {
        if (usuarios.find((u) => u.email === prospecto.contacto)) {
            toast.error("Ya existe un usuario con ese email")
            return
        }

        const isConfirmed = await openModal({
            title: "Convertir en cliente",
            text: "Se va a crear el usuario " + prospecto.contacto + " con contraseña 1234.",
        })
        if (!isConfirmed) return

        create("usuarios", { nombre: prospecto.local, email: prospecto.contacto, password: "1234", rol: ROLES.CLIENTE })
            .then((usuario) => {
                setUsuarios([...usuarios, usuario])
                return update("prospectos", prospecto.id, { estado: "cerrado" })
            })
            .then((actualizado) => {
                setProspectos(prospectos.map((p) => (p.id === actualizado.id ? actualizado : p)))
                toast.success("¡" + prospecto.local + " ahora es cliente!")
            })
            .catch((err) => console.log(err))
    }

    const filtrados = prospectos
        .filter((p) => filtro === "todos" || p.estado === filtro)
        .filter(
            (p) =>
                p.local.toLowerCase().includes(search.toLowerCase()) ||
                p.rubro.toLowerCase().includes(search.toLowerCase()),
        )

    const atrasados = prospectos.filter(
        (p) => diasHasta(p.proximoSeguimiento) < 0 && p.estado !== "cerrado" && p.estado !== "perdido",
    )

    return (
        <section className="space-y-6">
            <h1 className="text-2xl font-bold">Prospectos</h1>

            {atrasados.length > 0 && (
                <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">
                    Tenés {atrasados.length} seguimiento(s) atrasado(s): {atrasados.map((p) => p.local).join(", ")}
                </p>
            )}

            <ProspectoForm
                data={data}
                updateData={updateData}
                handleSubmit={handleSubmit}
                editando={selected !== null}
                cancelar={cancelar}
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                    {["todos", ...estadosProspecto].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFiltro(f)}
                            className={
                                "rounded-full px-4 py-1 text-sm font-medium capitalize " +
                                (filtro === f
                                    ? "bg-indigo-600 text-white"
                                    : "bg-white text-slate-600 ring-1 ring-slate-200")
                            }
                        >
                            {f}
                        </button>
                    ))}
                </div>
                <Buscador placeholder="Buscar local o rubro" onChange={setSearch} />
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filtrados.map((p) => {
                    const dias = diasHasta(p.proximoSeguimiento)
                    const activo = p.estado !== "cerrado" && p.estado !== "perdido"
                    return (
                        <article
                            key={p.id}
                            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                        >
                            <div className="flex items-start justify-between gap-2">
                                <div>
                                    <h2 className="font-semibold">{p.local}</h2>
                                    <p className="text-xs text-slate-500">{p.rubro}</p>
                                </div>
                                <Badge valor={p.estado} texto={p.estado} />
                            </div>
                            <p className="mt-3 text-sm">{p.contacto}</p>
                            <p className="text-sm text-slate-500">{p.telefono}</p>
                            {p.notas && <p className="mt-2 text-sm italic text-slate-600">"{p.notas}"</p>}
                            {activo && (
                                <p
                                    className={
                                        "mt-3 text-sm font-medium " + (dias < 0 ? "text-red-600" : "text-slate-600")
                                    }
                                >
                                    📅 Seguimiento: {formatearFecha(p.proximoSeguimiento)}
                                    {dias < 0 && " (atrasado)"}
                                    {dias === 0 && " (hoy)"}
                                </p>
                            )}
                            <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-3 text-sm">
                                <button
                                    onClick={() => handleEdit(p)}
                                    className="font-medium text-amber-700 hover:text-amber-900"
                                >
                                    Editar
                                </button>
                                <button
                                    onClick={() => handleDelete(p)}
                                    className="font-medium text-red-700 hover:text-red-900"
                                >
                                    Eliminar
                                </button>
                                {p.estado === "interesado" && (
                                    <button
                                        onClick={() => convertirEnCliente(p)}
                                        className="ml-auto font-medium text-emerald-700 hover:text-emerald-900"
                                    >
                                        Convertir en cliente →
                                    </button>
                                )}
                            </div>
                        </article>
                    )
                })}
            </div>
            {filtrados.length === 0 && <p className="text-center text-slate-500">No hay prospectos.</p>}
        </section>
    )
}
