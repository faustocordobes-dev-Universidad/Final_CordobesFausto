import { useEffect, useState } from "react"
import { getAll } from "../../services/api"
import ServiceCard from "../../components/ui/ServiceCard"
import SectionTitle from "../../components/ui/SectionTitle"

export default function Servicios() {
    const [servicios, setServicios] = useState([])
    const [cargando, setCargando] = useState(true)

    useEffect(() => {
        getAll("servicios")
            .then((datos) => setServicios(datos))
            .catch((err) => console.log(err))
            .finally(() => setCargando(false))
    }, [])

    return (
        <section>
            <SectionTitle
                titulo="Nuestros servicios"
                subtitulo="Precios de referencia. El presupuesto final depende de cada proyecto."
            />
            {cargando && <p className="text-center text-slate-500">Cargando servicios...</p>}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {servicios.map((servicio) => (
                    <ServiceCard key={servicio.id} {...servicio} />
                ))}
            </div>
        </section>
    )
}
