import db from "../db/db.js"
import { crearError } from "../utils/errores.js"

const campos = `id, cliente_id AS "clienteId", cliente_nombre AS "clienteNombre", proyecto_id AS "proyectoId", proyecto_nombre AS "proyectoNombre", asunto, descripcion, prioridad, estado, fecha::text AS fecha, respuestas`

export async function getTickets(usuario) {
    if (usuario.rol == "cliente") {
        const { rows } = await db.query(`SELECT ${campos} FROM tickets WHERE cliente_id=$1 ORDER BY id`, [usuario.id])
        return rows
    }
    const { rows } = await db.query(`SELECT ${campos} FROM tickets ORDER BY id`)
    return rows
}

export async function getTicket(id) {
    const { rows } = await db.query(`SELECT ${campos} FROM tickets WHERE id=$1`, [id])
    if (!rows[0]) {
        throw crearError("Ticket no encontrado", 404)
    }
    return rows[0]
}

export async function createTicket(ticket) {
    const query = `INSERT INTO tickets (cliente_id, cliente_nombre, proyecto_id, proyecto_nombre, asunto, descripcion, prioridad, estado, fecha, respuestas) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING ${campos}`
    const { rows } = await db.query(query, [
        ticket.clienteId,
        ticket.clienteNombre,
        ticket.proyectoId,
        ticket.proyectoNombre,
        ticket.asunto,
        ticket.descripcion,
        ticket.prioridad,
        ticket.estado,
        ticket.fecha || null,
        JSON.stringify(ticket.respuestas ?? []),
    ])
    return rows[0]
}

export async function actualizarTicket(id, cambios) {
    const ticket = { ...(await getTicket(id)), ...cambios }
    const query = `UPDATE tickets SET cliente_id=$1, cliente_nombre=$2, proyecto_id=$3, proyecto_nombre=$4, asunto=$5, descripcion=$6, prioridad=$7, estado=$8, fecha=$9, respuestas=$10 WHERE id=$11 RETURNING ${campos}`
    const { rows } = await db.query(query, [
        ticket.clienteId,
        ticket.clienteNombre,
        ticket.proyectoId,
        ticket.proyectoNombre,
        ticket.asunto,
        ticket.descripcion,
        ticket.prioridad,
        ticket.estado,
        ticket.fecha || null,
        JSON.stringify(ticket.respuestas ?? []),
        id,
    ])
    return rows[0]
}

export async function eliminarTicket(id) {
    await getTicket(id)
    await db.query("DELETE FROM tickets WHERE id=$1", [id])
    return { message: "Ticket eliminado" }
}
