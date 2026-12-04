import db from "../db/db.js"
import { crearError } from "../utils/errores.js"

const campos = `id, local, rubro, contacto, telefono, estado, proximo_seguimiento::text AS "proximoSeguimiento", notas`

export async function getProspectos() {
    const { rows } = await db.query(`SELECT ${campos} FROM prospectos ORDER BY id`)
    return rows
}

export async function getProspecto(id) {
    const { rows } = await db.query(`SELECT ${campos} FROM prospectos WHERE id=$1`, [id])
    if (!rows[0]) {
        throw crearError("Prospecto no encontrado", 404)
    }
    return rows[0]
}

export async function createProspecto(prospecto) {
    const query = `INSERT INTO prospectos (local, rubro, contacto, telefono, estado, proximo_seguimiento, notas) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING ${campos}`
    const { rows } = await db.query(query, [
        prospecto.local,
        prospecto.rubro,
        prospecto.contacto,
        prospecto.telefono,
        prospecto.estado,
        prospecto.proximoSeguimiento || null,
        prospecto.notas,
    ])
    return rows[0]
}

export async function actualizarProspecto(id, cambios) {
    const prospecto = { ...(await getProspecto(id)), ...cambios }
    const query = `UPDATE prospectos SET local=$1, rubro=$2, contacto=$3, telefono=$4, estado=$5, proximo_seguimiento=$6, notas=$7 WHERE id=$8 RETURNING ${campos}`
    const { rows } = await db.query(query, [
        prospecto.local,
        prospecto.rubro,
        prospecto.contacto,
        prospecto.telefono,
        prospecto.estado,
        prospecto.proximoSeguimiento || null,
        prospecto.notas,
        id,
    ])
    return rows[0]
}

export async function eliminarProspecto(id) {
    await getProspecto(id)
    await db.query("DELETE FROM prospectos WHERE id=$1", [id])
    return { message: "Prospecto eliminado" }
}
