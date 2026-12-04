export const formatearPrecio = (numero) => "$ " + Number(numero).toLocaleString("es-AR")

export const formatearFecha = (fecha) => fecha.split("-").reverse().join("/")

export const hoy = () => new Date().toISOString().slice(0, 10)

export const diasHasta = (fecha) =>
    Math.round((new Date(fecha + "T00:00:00") - new Date(hoy() + "T00:00:00")) / 86400000)

export const formatearPeriodo = (periodo) => {
    const meses = [
        "Enero",
        "Febrero",
        "Marzo",
        "Abril",
        "Mayo",
        "Junio",
        "Julio",
        "Agosto",
        "Septiembre",
        "Octubre",
        "Noviembre",
        "Diciembre",
    ]
    const [anio, mes] = periodo.split("-")
    return meses[Number(mes) - 1] + " " + anio
}
