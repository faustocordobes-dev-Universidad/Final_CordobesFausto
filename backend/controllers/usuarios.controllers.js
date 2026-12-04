import * as usuarioService from "../services/usuarios.services.js"
import { validarUsuario, validarUsuarioParcial, validarLogin } from "../dtos/usuarios.dto.js"

export async function getUsuarios(req, res, next) {
    try {
        const usuarios = await usuarioService.getUsuarios()
        res.status(200).json(usuarios)
    } catch (error) {
        next(error)
    }
}

export async function getUsuario(req, res, next) {
    try {
        const usuario = await usuarioService.getUsuario(req.params.id)
        res.status(200).json(usuario)
    } catch (error) {
        next(error)
    }
}

export async function createUsuario(req, res, next) {
    try {
        const { success, data } = validarUsuario(req.body)
        if (!success) {
            return res.status(400).json({ message: "Datos del usuario incompletos o inválidos" })
        }
        const nuevo = await usuarioService.createUsuario(data)
        res.status(201).json(nuevo)
    } catch (error) {
        next(error)
    }
}

export async function actualizarUsuario(req, res, next) {
    try {
        const { success, data } = validarUsuarioParcial(req.body)
        if (!success) {
            return res.status(400).json({ message: "Datos del usuario inválidos" })
        }
        const usuario = await usuarioService.actualizarUsuario(req.params.id, data)
        res.status(200).json(usuario)
    } catch (error) {
        next(error)
    }
}

export async function eliminarUsuario(req, res, next) {
    try {
        if (req.params.id == req.usuario.id) {
            return res.status(400).json({ message: "No podés eliminar tu propio usuario" })
        }
        const resultado = await usuarioService.eliminarUsuario(req.params.id)
        res.status(200).json(resultado)
    } catch (error) {
        next(error)
    }
}

export async function loginUsuario(req, res, next) {
    try {
        const { success, data } = validarLogin(req.body)
        if (!success) {
            return res.status(400).json({ message: "Completá el email y la contraseña" })
        }
        const sesion = await usuarioService.loginUsuario(data)
        res.status(200).json(sesion)
    } catch (error) {
        next(error)
    }
}

export function perfilUsuario(req, res) {
    res.status(200).json(req.usuario)
}
