import db from "../db/db.js"
import { crearError } from "../utils/errores.js"

const campos = `id, nombre, descripcion, precio, abono_mensual AS "abonoMensual", icono`

export async function getServicios() {
    const { rows } = await db.query(`SELECT ${campos} FROM servicios ORDER BY id`)
    return rows
}

export async function getServicio(id) {
    const { rows } = await db.query(`SELECT ${campos} FROM servicios WHERE id=$1`, [id])
    if (!rows[0]) {
        throw crearError("Servicio no encontrado", 404)
    }
    return rows[0]
}

export async function createServicio(servicio) {
    const query = `INSERT INTO servicios (nombre, descripcion, precio, abono_mensual, icono) VALUES ($1, $2, $3, $4, $5) RETURNING ${campos}`
    const { rows } = await db.query(query, [
        servicio.nombre,
        servicio.descripcion,
        servicio.precio,
        servicio.abonoMensual,
        servicio.icono,
    ])
    return rows[0]
}

export async function actualizarServicio(id, cambios) {
    const servicio = { ...(await getServicio(id)), ...cambios }
    const query = `UPDATE servicios SET nombre=$1, descripcion=$2, precio=$3, abono_mensual=$4, icono=$5 WHERE id=$6 RETURNING ${campos}`
    const { rows } = await db.query(query, [
        servicio.nombre,
        servicio.descripcion,
        servicio.precio,
        servicio.abonoMensual,
        servicio.icono,
        id,
    ])
    return rows[0]
}

export async function eliminarServicio(id) {
    await getServicio(id)
    await db.query("DELETE FROM servicios WHERE id=$1", [id])
    return { message: "Servicio eliminado" }
}
