import db from "../db/db.js"
import bcrypt from "bcrypt"
import { generarToken } from "../utils/jwt.js"
import { crearError } from "../utils/errores.js"

const campos = "id, nombre, email, rol"

export async function getUsuarios() {
    const { rows } = await db.query(`SELECT ${campos} FROM usuarios WHERE activo=true ORDER BY id`)
    return rows
}

export async function getUsuario(id) {
    const { rows } = await db.query(`SELECT ${campos} FROM usuarios WHERE id=$1 AND activo=true`, [id])
    if (!rows[0]) {
        throw crearError("Usuario no encontrado", 404)
    }
    return rows[0]
}

async function existeEmail(email, id = 0) {
    const { rows } = await db.query("SELECT id FROM usuarios WHERE email=$1 AND activo=true AND id<>$2", [email, id])
    return rows.length > 0
}

export async function createUsuario(usuario) {
    if (await existeEmail(usuario.email)) {
        throw crearError("Ya existe un usuario con ese email", 400)
    }
    const password = await bcrypt.hash(usuario.password, 10)
    const query = `INSERT INTO usuarios (nombre, email, password, rol) VALUES ($1, $2, $3, $4) RETURNING ${campos}`
    const { rows } = await db.query(query, [usuario.nombre, usuario.email, password, usuario.rol])
    return rows[0]
}

export async function actualizarUsuario(id, cambios) {
    const usuario = { ...(await getUsuario(id)), ...cambios }
    if (await existeEmail(usuario.email, id)) {
        throw crearError("Ya existe un usuario con ese email", 400)
    }
    if (cambios.password) {
        const password = await bcrypt.hash(cambios.password, 10)
        await db.query("UPDATE usuarios SET password=$1 WHERE id=$2", [password, id])
    }
    const query = `UPDATE usuarios SET nombre=$1, email=$2, rol=$3, updated_at=$4 WHERE id=$5 RETURNING ${campos}`
    const { rows } = await db.query(query, [usuario.nombre, usuario.email, usuario.rol, new Date(), id])
    return rows[0]
}

export async function eliminarUsuario(id) {
    await getUsuario(id)
    await db.query("UPDATE usuarios SET activo=false, updated_at=$1 WHERE id=$2", [new Date(), id])
    return { message: "Usuario eliminado" }
}

export async function loginUsuario({ email, password }) {
    const { rows } = await db.query("SELECT * FROM usuarios WHERE email=$1 AND activo=true", [email])
    const usuario = rows[0]
    if (!usuario) {
        throw crearError("Usuario o contraseña incorrectos", 401)
    }
    const ok = await bcrypt.compare(password, usuario.password)
    if (!ok) {
        throw crearError("Usuario o contraseña incorrectos", 401)
    }
    const datos = { id: usuario.id, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol }
    const token = generarToken(datos)
    return { token, usuario: datos }
}
