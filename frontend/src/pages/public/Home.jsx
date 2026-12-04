import { useEffect, useState } from "react"
import { Link } from "react-router"
import { getAll } from "../../services/api"
import ServiceCard from "../../components/ui/ServiceCard"

export default function Home() {
    const [destacados, setDestacados] = useState([])

    useEffect(() => {
        getAll("servicios")
            .then((datos) => setDestacados(datos.slice(0, 3)))
            .catch((err) => console.log(err))
    }, [])

    return (
        <div className="space-y-16">
            <section className="rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 px-6 py-16 text-center text-white">
                <h1 className="text-4xl font-bold sm:text-5xl">Apps y páginas para tu local</h1>
                <p className="mx-auto mt-4 max-w-2xl text-indigo-100">
                    En F-C Web Studio creamos cartas virtuales, gestores de turnos y sistemas de gestión para locales y
                    emprendimientos de la zona.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <Link
                        to="/servicios"
                        className="rounded-lg bg-white px-5 py-3 font-medium text-indigo-700 hover:bg-indigo-50"
                    >
                        Ver servicios
                    </Link>
                    <Link
                        to="/contacto"
                        className="rounded-lg border border-white/60 px-5 py-3 font-medium text-white hover:bg-white/10"
                    >
                        Quiero mi app
                    </Link>
                </div>
            </section>

            <section>
                <h2 className="mb-6 text-2xl font-bold">Servicios destacados</h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {destacados.map((servicio) => (
                        <ServiceCard key={servicio.id} {...servicio} />
                    ))}
                </div>
            </section>

            <section className="grid gap-6 text-center sm:grid-cols-3">
                <div className="rounded-2xl bg-white p-6 shadow-sm">
                    <p className="text-3xl font-bold text-indigo-600">1</p>
                    <p className="mt-1 text-slate-500">Nos contás qué necesitás</p>
                </div>
                <div className="rounded-2xl bg-white p-6 shadow-sm">
                    <p className="text-3xl font-bold text-indigo-600">2</p>
                    <p className="mt-1 text-slate-500">Te pasamos un presupuesto</p>
                </div>
                <div className="rounded-2xl bg-white p-6 shadow-sm">
                    <p className="text-3xl font-bold text-indigo-600">3</p>
                    <p className="mt-1 text-slate-500">Seguís el avance online</p>
                </div>
            </section>
        </div>
    )
}
