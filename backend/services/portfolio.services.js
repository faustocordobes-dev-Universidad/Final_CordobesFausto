import db from "../db/db.js"
import { crearError } from "../utils/errores.js"

const campos = `id, tipo, ejemplo, descripcion`

export async function getPortfolio() {
    const { rows } = await db.query(`SELECT ${campos} FROM portfolio ORDER BY id`)
    return rows
}

export async function getTrabajo(id) {
    const { rows } = await db.query(`SELECT ${campos} FROM portfolio WHERE id=$1`, [id])
    if (!rows[0]) {
        throw crearError("Trabajo no encontrado", 404)
    }
    return rows[0]
}

export async function createTrabajo(trabajo) {
    const query = `INSERT INTO portfolio (tipo, ejemplo, descripcion) VALUES ($1, $2, $3) RETURNING ${campos}`
    const { rows } = await db.query(query, [trabajo.tipo, trabajo.ejemplo, trabajo.descripcion])
    return rows[0]
}

export async function actualizarTrabajo(id, cambios) {
    const trabajo = { ...(await getTrabajo(id)), ...cambios }
    const query = `UPDATE portfolio SET tipo=$1, ejemplo=$2, descripcion=$3 WHERE id=$4 RETURNING ${campos}`
    const { rows } = await db.query(query, [trabajo.tipo, trabajo.ejemplo, trabajo.descripcion, id])
    return rows[0]
}

export async function eliminarTrabajo(id) {
    await getTrabajo(id)
    await db.query("DELETE FROM portfolio WHERE id=$1", [id])
    return { message: "Trabajo eliminado" }
}
