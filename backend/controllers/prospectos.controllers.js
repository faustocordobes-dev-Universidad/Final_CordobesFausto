import * as prospectoService from "../services/prospectos.services.js"
import { validarProspecto, validarProspectoParcial } from "../dtos/prospectos.dto.js"

export async function getProspectos(req, res, next) {
    try {
        const prospectos = await prospectoService.getProspectos()
        res.status(200).json(prospectos)
    } catch (error) {
        next(error)
    }
}

export async function getProspecto(req, res, next) {
    try {
        const prospecto = await prospectoService.getProspecto(req.params.id)
        res.status(200).json(prospecto)
    } catch (error) {
        next(error)
    }
}

export async function createProspecto(req, res, next) {
    try {
        const { success, data } = validarProspecto(req.body)
        if (!success) {
            return res.status(400).json({ message: "Faltan datos o hay datos inválidos" })
        }
        const nuevo = await prospectoService.createProspecto(data)
        res.status(201).json(nuevo)
    } catch (error) {
        next(error)
    }
}

export async function actualizarProspecto(req, res, next) {
    try {
        const { success, data } = validarProspectoParcial(req.body)
        if (!success) {
            return res.status(400).json({ message: "Hay datos inválidos" })
        }
        const prospecto = await prospectoService.actualizarProspecto(req.params.id, data)
        res.status(200).json(prospecto)
    } catch (error) {
        next(error)
    }
}

export async function eliminarProspecto(req, res, next) {
    try {
        const resultado = await prospectoService.eliminarProspecto(req.params.id)
        res.status(200).json(resultado)
    } catch (error) {
        next(error)
    }
}
