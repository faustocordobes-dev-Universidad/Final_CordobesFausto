import db from "../db/db.js"
import { crearError } from "../utils/errores.js"

const campos = `id, titulo, organismo, fecha::text AS fecha, monto, estado`

export async function getVencimientos() {
    const { rows } = await db.query(`SELECT ${campos} FROM vencimientos ORDER BY fecha`)
    return rows
}

export async function getVencimiento(id) {
    const { rows } = await db.query(`SELECT ${campos} FROM vencimientos WHERE id=$1`, [id])
    if (!rows[0]) {
        throw crearError("Vencimiento no encontrado", 404)
    }
    return rows[0]
}

export async function createVencimiento(vencimiento) {
    const query = `INSERT INTO vencimientos (titulo, organismo, fecha, monto, estado) VALUES ($1, $2, $3, $4, $5) RETURNING ${campos}`
    const { rows } = await db.query(query, [
        vencimiento.titulo,
        vencimiento.organismo,
        vencimiento.fecha || null,
        vencimiento.monto,
        vencimiento.estado,
    ])
    return rows[0]
}

export async function actualizarVencimiento(id, cambios) {
    const vencimiento = { ...(await getVencimiento(id)), ...cambios }
    const query = `UPDATE vencimientos SET titulo=$1, organismo=$2, fecha=$3, monto=$4, estado=$5 WHERE id=$6 RETURNING ${campos}`
    const { rows } = await db.query(query, [
        vencimiento.titulo,
        vencimiento.organismo,
        vencimiento.fecha || null,
        vencimiento.monto,
        vencimiento.estado,
        id,
    ])
    return rows[0]
}

export async function eliminarVencimiento(id) {
    await getVencimiento(id)
    await db.query("DELETE FROM vencimientos WHERE id=$1", [id])
    return { message: "Vencimiento eliminado" }
}
