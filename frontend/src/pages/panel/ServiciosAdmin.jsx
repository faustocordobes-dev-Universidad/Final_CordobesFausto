import { useEffect, useState } from "react"
import { toast } from "react-toastify"
import { getAll, create, update, remove } from "../../services/api"
import { useModal } from "../../contexts/modal.context"
import ServicioForm from "../../components/servicios/ServicioForm"
import ServicioFila from "../../components/servicios/ServicioFila"
import Buscador from "../../components/ui/Buscador"

const vacio = { nombre: "", descripcion: "", precio: "", abonoMensual: "", icono: "" }

export default function ServiciosAdmin() {
    const [servicios, setServicios] = useState([])
    const [data, setData] = useState(vacio)
    const [selected, setSelected] = useState(null)
    const [search, setSearch] = useState("")
    const { openModal } = useModal()

    useEffect(() => {
        getAll("servicios")
            .then((datos) => setServicios(datos))
            .catch((err) => console.log(err))
    }, [])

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
        const { nombre, descripcion, precio, abonoMensual, icono } = data

        if (!nombre || !descripcion || precio === "" || abonoMensual === "") {
            toast.error("Completá nombre, descripción, precio y abono")
            return
        }

        if (Number(precio) < 0 || Number(abonoMensual) < 0) {
            toast.error("Los precios no pueden ser negativos")
            return
        }

        const servicio = {
            nombre,
            descripcion,
            precio: Number(precio),
            abonoMensual: Number(abonoMensual),
            icono: icono || "🧩",
        }

        if (selected) {
            update("servicios", selected.id, servicio)
                .then((actualizado) => {
                    setServicios(servicios.map((s) => (s.id === actualizado.id ? actualizado : s)))
                    toast.success("Servicio actualizado")
                    cancelar()
                })
                .catch((err) => console.log(err))
            return
        }

        create("servicios", servicio)
            .then((nuevo) => {
                setServicios([...servicios, nuevo])
                toast.success("Servicio creado")
                cancelar()
            })
            .catch((err) => console.log(err))
    }

    const handleEdit = (id) => {
        const servicio = servicios.find((s) => s.id === id)
        setSelected(servicio)
        setData({
            nombre: servicio.nombre,
            descripcion: servicio.descripcion,
            precio: servicio.precio,
            abonoMensual: servicio.abonoMensual,
            icono: servicio.icono,
        })
    }

    const handleDelete = async (id) => {
        const isConfirmed = await openModal({
            title: "Eliminar servicio",
            text: "¿Seguro que querés eliminar este servicio? Ya no se va a mostrar en la web.",
        })

        if (isConfirmed) {
            remove("servicios", id)
                .then(() => {
                    setServicios(servicios.filter((s) => s.id !== id))
                    toast.success("Servicio eliminado")
                })
                .catch((err) => console.log(err))
        }
    }

    const filtrados = servicios.filter((s) => s.nombre.toLowerCase().includes(search.toLowerCase()))

    return (
        <section className="space-y-6">
            <h1 className="text-2xl font-bold">Servicios</h1>

            <ServicioForm
                data={data}
                updateData={updateData}
                handleSubmit={handleSubmit}
                editando={selected !== null}
                cancelar={cancelar}
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-slate-500">{filtrados.length} servicios</p>
                <Buscador placeholder="Buscar servicio" onChange={setSearch} />
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full min-w-160">
                    <thead className="bg-slate-100 text-left text-sm text-slate-700">
                        <tr>
                            <th className="p-3"></th>
                            <th className="p-3">Servicio</th>
                            <th className="p-3">Precio</th>
                            <th className="p-3">Abono mensual</th>
                            <th className="p-3 text-right">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtrados.map((servicio) => (
                            <ServicioFila
                                key={servicio.id}
                                id={servicio.id}
                                nombre={servicio.nombre}
                                icono={servicio.icono}
                                precio={servicio.precio}
                                abonoMensual={servicio.abonoMensual}
                                handleEdit={handleEdit}
                                handleDelete={handleDelete}
                            />
                        ))}
                    </tbody>
                </table>
                {filtrados.length === 0 && (
                    <p className="p-6 text-center text-slate-500">No se encontraron servicios</p>
                )}
            </div>
        </section>
    )
}
