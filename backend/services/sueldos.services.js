import db from "../db/db.js"
import { crearError } from "../utils/errores.js"

const campos = `id, empleado_id AS "empleadoId", empleado_nombre AS "empleadoNombre", periodo, sueldo_base AS "sueldoBase", extras, descuentos, estado`

export async function getSueldos() {
    const { rows } = await db.query(`SELECT ${campos} FROM sueldos ORDER BY id`)
    return rows
}

export async function getSueldo(id) {
    const { rows } = await db.query(`SELECT ${campos} FROM sueldos WHERE id=$1`, [id])
    if (!rows[0]) {
        throw crearError("Sueldo no encontrado", 404)
    }
    return rows[0]
}

export async function createSueldo(sueldo) {
    const query = `INSERT INTO sueldos (empleado_id, empleado_nombre, periodo, sueldo_base, extras, descuentos, estado) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING ${campos}`
    const { rows } = await db.query(query, [
        sueldo.empleadoId,
        sueldo.empleadoNombre,
        sueldo.periodo,
        sueldo.sueldoBase,
        sueldo.extras,
        sueldo.descuentos,
        sueldo.estado,
    ])
    return rows[0]
}

export async function actualizarSueldo(id, cambios) {
    const sueldo = { ...(await getSueldo(id)), ...cambios }
    const query = `UPDATE sueldos SET empleado_id=$1, empleado_nombre=$2, periodo=$3, sueldo_base=$4, extras=$5, descuentos=$6, estado=$7 WHERE id=$8 RETURNING ${campos}`
    const { rows } = await db.query(query, [
        sueldo.empleadoId,
        sueldo.empleadoNombre,
        sueldo.periodo,
        sueldo.sueldoBase,
        sueldo.extras,
        sueldo.descuentos,
        sueldo.estado,
        id,
    ])
    return rows[0]
}

export async function eliminarSueldo(id) {
    await getSueldo(id)
    await db.query("DELETE FROM sueldos WHERE id=$1", [id])
    return { message: "Sueldo eliminado" }
}
