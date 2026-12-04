import * as vencimientoService from "../services/vencimientos.services.js"
import { validarVencimiento, validarVencimientoParcial } from "../dtos/vencimientos.dto.js"

export async function getVencimientos(req, res, next) {
    try {
        const vencimientos = await vencimientoService.getVencimientos()
        res.status(200).json(vencimientos)
    } catch (error) {
        next(error)
    }
}

export async function getVencimiento(req, res, next) {
    try {
        const vencimiento = await vencimientoService.getVencimiento(req.params.id)
        res.status(200).json(vencimiento)
    } catch (error) {
        next(error)
    }
}

export async function createVencimiento(req, res, next) {
    try {
        const { success, data } = validarVencimiento(req.body)
        if (!success) {
            return res.status(400).json({ message: "Faltan datos o hay datos inválidos" })
        }
        const nuevo = await vencimientoService.createVencimiento(data)
        res.status(201).json(nuevo)
    } catch (error) {
        next(error)
    }
}

export async function actualizarVencimiento(req, res, next) {
    try {
        const { success, data } = validarVencimientoParcial(req.body)
        if (!success) {
            return res.status(400).json({ message: "Hay datos inválidos" })
        }
        const vencimiento = await vencimientoService.actualizarVencimiento(req.params.id, data)
        res.status(200).json(vencimiento)
    } catch (error) {
        next(error)
    }
}

export async function eliminarVencimiento(req, res, next) {
    try {
        const resultado = await vencimientoService.eliminarVencimiento(req.params.id)
        res.status(200).json(resultado)
    } catch (error) {
        next(error)
    }
}
