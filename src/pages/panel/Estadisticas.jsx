import { useColeccion } from "../../hooks/useColeccion"
import { ETAPAS, ETAPA_LABELS } from "../../utils/etapas"
import { ROLES } from "../../utils/roles"
import { formatearPrecio } from "../../utils/formato"
import Tarjeta from "../../components/ui/Tarjeta"
import BarraGrafico from "../../components/ui/BarraGrafico"

export default function Estadisticas() {
    const { datos: usuarios } = useColeccion("usuarios")
    const { datos: proyectos } = useColeccion("proyectos")
    const { datos: solicitudes } = useColeccion("solicitudes")
    const { datos: facturas } = useColeccion("facturas")
    const { datos: tickets } = useColeccion("tickets")
    const { datos: prospectos } = useColeccion("prospectos")

    const clientes = usuarios.filter((u) => u.rol === ROLES.CLIENTE).length
    const activos = proyectos.filter((p) => p.etapa !== "entregado").length
    const pendientes = solicitudes.filter((s) => s.estado === "pendiente").length
    const ticketsAbiertos = tickets.filter((t) => t.estado !== "resuelto").length
    const cobrado = facturas.filter((f) => f.estado === "cobrada").reduce((acc, f) => acc + f.monto, 0)
    const abonos = proyectos.reduce((acc, p) => acc + p.abonoMensual, 0)

    const porEtapa = ETAPAS.map((etapa) => ({ etapa, cantidad: proyectos.filter((p) => p.etapa === etapa).length }))
    const maxEtapa = Math.max(1, ...porEtapa.map((e) => e.cantidad))

    const nombresServicios = proyectos.reduce((acc, p) => [...acc, ...p.servicios], [])
    const conteo = nombresServicios
        .filter((n, i, lista) => lista.indexOf(n) === i)
        .map((nombre) => ({ nombre, cantidad: nombresServicios.filter((n) => n === nombre).length }))
        .sort((a, b) => b.cantidad - a.cantidad)
    const maxServicio = Math.max(1, ...conteo.map((s) => s.cantidad))

    const estadosProspecto = ["nuevo", "contactado", "interesado", "cerrado", "perdido"]
    const nombresEstado = {
        nuevo: "Nuevo",
        contactado: "Contactado",
        interesado: "Interesado",
        cerrado: "Cerrado",
        perdido: "Perdido",
    }
    const cerrados = prospectos.filter((p) => p.estado === "cerrado").length
    const conversion = prospectos.length > 0 ? Math.round((cerrados / prospectos.length) * 100) : 0

    return (
        <section className="space-y-6">
            <h1 className="text-2xl font-bold">Estadísticas</h1>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <Tarjeta titulo="Clientes" valor={clientes} />
                <Tarjeta titulo="Proyectos en curso" valor={activos} detalle={proyectos.length + " en total"} />
                <Tarjeta
                    titulo="Solicitudes pendientes"
                    valor={pendientes}
                    color={pendientes > 0 ? "text-amber-600" : undefined}
                />
                <Tarjeta
                    titulo="Tickets sin resolver"
                    valor={ticketsAbiertos}
                    color={ticketsAbiertos > 0 ? "text-red-600" : undefined}
                />
                <Tarjeta titulo="Total cobrado" valor={formatearPrecio(cobrado)} color="text-emerald-600" />
                <Tarjeta
                    titulo="Abonos mensuales"
                    valor={formatearPrecio(abonos)}
                    detalle="Ingreso fijo por mantenimiento"
                    color="text-indigo-600"
                />
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="font-semibold">Proyectos por etapa</h2>
                    {porEtapa.map((e) => (
                        <BarraGrafico
                            key={e.etapa}
                            etiqueta={ETAPA_LABELS[e.etapa]}
                            valor={e.cantidad}
                            maximo={maxEtapa}
                        />
                    ))}
                </div>

                <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="font-semibold">Servicios más vendidos</h2>
                    {conteo.length === 0 && <p className="text-sm text-slate-500">Sin datos</p>}
                    {conteo.map((s) => (
                        <BarraGrafico key={s.nombre} etiqueta={s.nombre} valor={s.cantidad} maximo={maxServicio} />
                    ))}
                </div>

                <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="font-semibold">Embudo comercial</h2>
                    {estadosProspecto.map((estado) => (
                        <BarraGrafico
                            key={estado}
                            etiqueta={nombresEstado[estado]}
                            valor={prospectos.filter((p) => p.estado === estado).length}
                            maximo={Math.max(1, prospectos.length)}
                        />
                    ))}
                    <p className="border-t border-slate-100 pt-3 text-sm text-slate-500">
                        Conversión: <span className="font-bold text-slate-800">{conversion}%</span> de los prospectos se
                        hicieron clientes
                    </p>
                </div>
            </div>
        </section>
    )
}
