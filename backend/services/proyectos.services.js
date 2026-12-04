import db from "../db/db.js"
import { crearError } from "../utils/errores.js"

const campos = `id, nombre, cliente_id AS "clienteId", cliente_nombre AS "clienteNombre", dev_id AS "devId", dev_nombre AS "devNombre", servicios, total, abono_mensual AS "abonoMensual", etapa, fecha_inicio::text AS "fechaInicio"`

export async function getProyectos(usuario) {
    if (usuario.rol == "cliente") {
        const { rows } = await db.query(`SELECT ${campos} FROM proyectos WHERE cliente_id=$1 ORDER BY id`, [usuario.id])
        return rows
    }
    const { rows } = await db.query(`SELECT ${campos} FROM proyectos ORDER BY id`)
    return rows
}

export async function getProyecto(id) {
    const { rows } = await db.query(`SELECT ${campos} FROM proyectos WHERE id=$1`, [id])
    if (!rows[0]) {
        throw crearError("Proyecto no encontrado", 404)
    }
    return rows[0]
}

export async function createProyecto(proyecto) {
    const query = `INSERT INTO proyectos (nombre, cliente_id, cliente_nombre, dev_id, dev_nombre, servicios, total, abono_mensual, etapa, fecha_inicio) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING ${campos}`
    const { rows } = await db.query(query, [
        proyecto.nombre,
        proyecto.clienteId,
        proyecto.clienteNombre,
        proyecto.devId,
        proyecto.devNombre,
        proyecto.servicios,
        proyecto.total,
        proyecto.abonoMensual,
        proyecto.etapa,
        proyecto.fechaInicio || null,
    ])
    return rows[0]
}

export async function actualizarProyecto(id, cambios) {
    const proyecto = { ...(await getProyecto(id)), ...cambios }
    const query = `UPDATE proyectos SET nombre=$1, cliente_id=$2, cliente_nombre=$3, dev_id=$4, dev_nombre=$5, servicios=$6, total=$7, abono_mensual=$8, etapa=$9, fecha_inicio=$10 WHERE id=$11 RETURNING ${campos}`
    const { rows } = await db.query(query, [
        proyecto.nombre,
        proyecto.clienteId,
        proyecto.clienteNombre,
        proyecto.devId,
        proyecto.devNombre,
        proyecto.servicios,
        proyecto.total,
        proyecto.abonoMensual,
        proyecto.etapa,
        proyecto.fechaInicio || null,
        id,
    ])
    return rows[0]
}

export async function eliminarProyecto(id) {
    await getProyecto(id)
    await db.query("DELETE FROM proyectos WHERE id=$1", [id])
    return { message: "Proyecto eliminado" }
}
