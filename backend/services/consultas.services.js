import db from "../db/db.js"
import { crearError } from "../utils/errores.js"

const campos = `id, nombre, email, mensaje, fecha::text AS fecha, leida`

export async function getConsultas() {
    const { rows } = await db.query(`SELECT ${campos} FROM consultas ORDER BY id`)
    return rows
}

export async function getConsulta(id) {
    const { rows } = await db.query(`SELECT ${campos} FROM consultas WHERE id=$1`, [id])
    if (!rows[0]) {
        throw crearError("Consulta no encontrada", 404)
    }
    return rows[0]
}

export async function createConsulta(consulta) {
    const query = `INSERT INTO consultas (nombre, email, mensaje, fecha, leida) VALUES ($1, $2, $3, $4, $5) RETURNING ${campos}`
    const { rows } = await db.query(query, [
        consulta.nombre,
        consulta.email,
        consulta.mensaje,
        consulta.fecha || null,
        consulta.leida,
    ])
    return rows[0]
}

export async function actualizarConsulta(id, cambios) {
    const consulta = { ...(await getConsulta(id)), ...cambios }
    const query = `UPDATE consultas SET nombre=$1, email=$2, mensaje=$3, fecha=$4, leida=$5 WHERE id=$6 RETURNING ${campos}`
    const { rows } = await db.query(query, [
        consulta.nombre,
        consulta.email,
        consulta.mensaje,
        consulta.fecha || null,
        consulta.leida,
        id,
    ])
    return rows[0]
}

export async function eliminarConsulta(id) {
    await getConsulta(id)
    await db.query("DELETE FROM consultas WHERE id=$1", [id])
    return { message: "Consulta eliminada" }
}
