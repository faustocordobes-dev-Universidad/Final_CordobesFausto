import { usuariosIniciales } from "../data/usuarios"
import { serviciosIniciales } from "../data/servicios"
import { proyectosIniciales } from "../data/proyectos"
import { solicitudesIniciales } from "../data/solicitudes"
import { prospectosIniciales, consultasIniciales } from "../data/comercial"
import { sueldosIniciales, facturasIniciales, vencimientosIniciales } from "../data/contable"
import { ticketsIniciales } from "../data/tickets"

const datosIniciales = {
    usuarios: usuariosIniciales,
    servicios: serviciosIniciales,
    proyectos: proyectosIniciales,
    solicitudes: solicitudesIniciales,
    prospectos: prospectosIniciales,
    consultas: consultasIniciales,
    sueldos: sueldosIniciales,
    facturas: facturasIniciales,
    vencimientos: vencimientosIniciales,
    tickets: ticketsIniciales,
}

function leer(coleccion) {
    const guardado = localStorage.getItem(coleccion)
    if (guardado) return JSON.parse(guardado)
    const iniciales = datosIniciales[coleccion] ?? []
    localStorage.setItem(coleccion, JSON.stringify(iniciales))
    return iniciales
}

function guardar(coleccion, datos) {
    localStorage.setItem(coleccion, JSON.stringify(datos))
}

const demora = (valor) => new Promise((resolve) => setTimeout(() => resolve(valor), 300))

export function getAll(coleccion) {
    return demora(leer(coleccion))
}

export function getById(coleccion, id) {
    const item = leer(coleccion).find((i) => i.id == id)
    return item ? demora(item) : Promise.reject("No encontrado")
}

export function create(coleccion, nuevo) {
    const datos = leer(coleccion)
    const id = datos.length > 0 ? Math.max(...datos.map((i) => i.id)) + 1 : 1
    const item = { id, ...nuevo }
    guardar(coleccion, [...datos, item])
    return demora(item)
}

export function update(coleccion, id, cambios) {
    let actualizado = null
    const datos = leer(coleccion).map((i) => {
        if (i.id == id) {
            actualizado = { ...i, ...cambios, id: i.id }
            return actualizado
        }
        return i
    })
    if (!actualizado) return Promise.reject("No encontrado")
    guardar(coleccion, datos)
    return demora(actualizado)
}

export function remove(coleccion, id) {
    guardar(
        coleccion,
        leer(coleccion).filter((i) => i.id != id),
    )
    return demora("ok")
}
