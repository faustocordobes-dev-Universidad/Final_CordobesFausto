import * as proyectoService from "../services/proyectos.services.js"
import { validarProyecto, validarProyectoParcial } from "../dtos/proyectos.dto.js"

export async function getProyectos(req, res, next) {
    try {
        const proyectos = await proyectoService.getProyectos(req.usuario)
        res.status(200).json(proyectos)
    } catch (error) {
        next(error)
    }
}

export async function getProyecto(req, res, next) {
    try {
        const proyecto = await proyectoService.getProyecto(req.params.id)
        if (req.usuario.rol == "cliente" && proyecto.clienteId != req.usuario.id) {
            return res.status(403).json({ message: "No tenés permiso para ver este proyecto" })
        }
        res.status(200).json(proyecto)
    } catch (error) {
        next(error)
    }
}

export async function createProyecto(req, res, next) {
    try {
        const { success, data } = validarProyecto(req.body)
        if (!success) {
            return res.status(400).json({ message: "Faltan datos o hay datos inválidos" })
        }
        const nuevo = await proyectoService.createProyecto(data)
        res.status(201).json(nuevo)
    } catch (error) {
        next(error)
    }
}

export async function actualizarProyecto(req, res, next) {
    try {
        const { success, data } = validarProyectoParcial(req.body)
        if (!success) {
            return res.status(400).json({ message: "Hay datos inválidos" })
        }
        const proyecto = await proyectoService.actualizarProyecto(req.params.id, data)
        res.status(200).json(proyecto)
    } catch (error) {
        next(error)
    }
}

export async function eliminarProyecto(req, res, next) {
    try {
        const resultado = await proyectoService.eliminarProyecto(req.params.id)
        res.status(200).json(resultado)
    } catch (error) {
        next(error)
    }
}
