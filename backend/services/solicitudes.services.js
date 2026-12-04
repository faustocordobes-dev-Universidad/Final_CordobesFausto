import db from "../db/db.js"
import { crearError } from "../utils/errores.js"

const campos = `id, cliente_id AS "clienteId", cliente_nombre AS "clienteNombre", servicios, extras, urgente, total, abono_mensual AS "abonoMensual", comentario, estado, fecha::text AS fecha`

export async function getSolicitudes(usuario) {
    if (usuario.rol == "cliente") {
        const { rows } = await db.query(`SELECT ${campos} FROM solicitudes WHERE cliente_id=$1 ORDER BY id`, [
            usuario.id,
        ])
        return rows
    }
    const { rows } = await db.query(`SELECT ${campos} FROM solicitudes ORDER BY id`)
    return rows
}

export async function getSolicitud(id) {
    const { rows } = await db.query(`SELECT ${campos} FROM solicitudes WHERE id=$1`, [id])
    if (!rows[0]) {
        throw crearError("Solicitud no encontrada", 404)
    }
    return rows[0]
}

export async function createSolicitud(solicitud) {
    const query = `INSERT INTO solicitudes (cliente_id, cliente_nombre, servicios, extras, urgente, total, abono_mensual, comentario, estado, fecha) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING ${campos}`
    const { rows } = await db.query(query, [
        solicitud.clienteId,
        solicitud.clienteNombre,
        solicitud.servicios,
        solicitud.extras,
        solicitud.urgente,
        solicitud.total,
        solicitud.abonoMensual,
        solicitud.comentario,
        solicitud.estado,
        solicitud.fecha || null,
    ])
    return rows[0]
}

export async function actualizarSolicitud(id, cambios) {
    const solicitud = { ...(await getSolicitud(id)), ...cambios }
    const query = `UPDATE solicitudes SET cliente_id=$1, cliente_nombre=$2, servicios=$3, extras=$4, urgente=$5, total=$6, abono_mensual=$7, comentario=$8, estado=$9, fecha=$10 WHERE id=$11 RETURNING ${campos}`
    const { rows } = await db.query(query, [
        solicitud.clienteId,
        solicitud.clienteNombre,
        solicitud.servicios,
        solicitud.extras,
        solicitud.urgente,
        solicitud.total,
        solicitud.abonoMensual,
        solicitud.comentario,
        solicitud.estado,
        solicitud.fecha || null,
        id,
    ])
    return rows[0]
}

export async function eliminarSolicitud(id) {
    await getSolicitud(id)
    await db.query("DELETE FROM solicitudes WHERE id=$1", [id])
    return { message: "Solicitud eliminada" }
}
