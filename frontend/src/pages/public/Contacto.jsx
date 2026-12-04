import { useState } from "react"
import { toast } from "react-toastify"
import { create } from "../../services/api"
import { hoy } from "../../utils/formato"
import SectionTitle from "../../components/ui/SectionTitle"

const vacio = { nombre: "", email: "", mensaje: "" }

export default function Contacto() {
    const [data, setData] = useState(vacio)
    const [enviando, setEnviando] = useState(false)

    const updateData = (e) => {
        const { name, value } = e.target
        setData({ ...data, [name]: value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const { nombre, email, mensaje } = data

        if (!nombre || !email || !mensaje) {
            toast.error("Completá todos los campos")
            return
        }

        setEnviando(true)
        create("consultas", { nombre, email, mensaje, fecha: hoy(), leida: false })
            .then(() => {
                toast.success("¡Gracias " + nombre + "! Te vamos a contactar pronto.")
                setData(vacio)
            })
            .catch((err) => console.log(err))
            .finally(() => setEnviando(false))
    }

    const claseInput =
        "w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-200"

    return (
        <section className="mx-auto max-w-xl">
            <SectionTitle titulo="Contacto" subtitulo="Contanos sobre tu local o emprendimiento." />
            <form
                onSubmit={handleSubmit}
                className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
                <input
                    className={claseInput}
                    name="nombre"
                    placeholder="Tu nombre"
                    value={data.nombre}
                    onChange={updateData}
                />
                <input
                    className={claseInput}
                    name="email"
                    type="email"
                    placeholder="Tu email"
                    value={data.email}
                    onChange={updateData}
                />
                <textarea
                    className={claseInput}
                    name="mensaje"
                    rows="4"
                    placeholder="¿Qué necesitás?"
                    value={data.mensaje}
                    onChange={updateData}
                />
                <button
                    disabled={enviando}
                    className="w-full rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
                    type="submit"
                >
                    {enviando ? "Enviando..." : "Enviar"}
                </button>
            </form>
        </section>
    )
}
