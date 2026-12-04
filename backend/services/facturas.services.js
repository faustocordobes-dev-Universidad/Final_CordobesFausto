import db from "../db/db.js"
import { crearError } from "../utils/errores.js"

const campos = `id, numero, cliente_nombre AS "clienteNombre", concepto, monto, fecha::text AS fecha, vencimiento::text AS vencimiento, estado`

export async function getFacturas() {
    const { rows } = await db.query(`SELECT ${campos} FROM facturas ORDER BY id`)
    return rows
}

export async function getFactura(id) {
    const { rows } = await db.query(`SELECT ${campos} FROM facturas WHERE id=$1`, [id])
    if (!rows[0]) {
        throw crearError("Factura no encontrada", 404)
    }
    return rows[0]
}

export async function createFactura(factura) {
    const query = `INSERT INTO facturas (numero, cliente_nombre, concepto, monto, fecha, vencimiento, estado) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING ${campos}`
    const { rows } = await db.query(query, [
        factura.numero,
        factura.clienteNombre,
        factura.concepto,
        factura.monto,
        factura.fecha || null,
        factura.vencimiento || null,
        factura.estado,
    ])
    return rows[0]
}

export async function actualizarFactura(id, cambios) {
    const factura = { ...(await getFactura(id)), ...cambios }
    const query = `UPDATE facturas SET numero=$1, cliente_nombre=$2, concepto=$3, monto=$4, fecha=$5, vencimiento=$6, estado=$7 WHERE id=$8 RETURNING ${campos}`
    const { rows } = await db.query(query, [
        factura.numero,
        factura.clienteNombre,
        factura.concepto,
        factura.monto,
        factura.fecha || null,
        factura.vencimiento || null,
        factura.estado,
        id,
    ])
    return rows[0]
}

export async function eliminarFactura(id) {
    await getFactura(id)
    await db.query("DELETE FROM facturas WHERE id=$1", [id])
    return { message: "Factura eliminada" }
}
