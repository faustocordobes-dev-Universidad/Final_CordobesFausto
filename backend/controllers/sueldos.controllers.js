import * as sueldoService from "../services/sueldos.services.js"
import { validarSueldo, validarSueldoParcial } from "../dtos/sueldos.dto.js"

export async function getSueldos(req, res, next) {
    try {
        const sueldos = await sueldoService.getSueldos()
        res.status(200).json(sueldos)
    } catch (error) {
        next(error)
    }
}

export async function getSueldo(req, res, next) {
    try {
        const sueldo = await sueldoService.getSueldo(req.params.id)
        res.status(200).json(sueldo)
    } catch (error) {
        next(error)
    }
}

export async function createSueldo(req, res, next) {
    try {
        const { success, data } = validarSueldo(req.body)
        if (!success) {
            return res.status(400).json({ message: "Faltan datos o hay datos inválidos" })
        }
        const nuevo = await sueldoService.createSueldo(data)
        res.status(201).json(nuevo)
    } catch (error) {
        next(error)
    }
}

export async function actualizarSueldo(req, res, next) {
    try {
        const { success, data } = validarSueldoParcial(req.body)
        if (!success) {
            return res.status(400).json({ message: "Hay datos inválidos" })
        }
        const sueldo = await sueldoService.actualizarSueldo(req.params.id, data)
        res.status(200).json(sueldo)
    } catch (error) {
        next(error)
    }
}

export async function eliminarSueldo(req, res, next) {
    try {
        const resultado = await sueldoService.eliminarSueldo(req.params.id)
        res.status(200).json(resultado)
    } catch (error) {
        next(error)
    }
}
