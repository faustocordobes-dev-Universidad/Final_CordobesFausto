import * as trabajoService from "../services/portfolio.services.js"
import { validarTrabajo, validarTrabajoParcial } from "../dtos/portfolio.dto.js"

export async function getPortfolio(req, res, next) {
    try {
        const portfolio = await trabajoService.getPortfolio()
        res.status(200).json(portfolio)
    } catch (error) {
        next(error)
    }
}

export async function getTrabajo(req, res, next) {
    try {
        const trabajo = await trabajoService.getTrabajo(req.params.id)
        res.status(200).json(trabajo)
    } catch (error) {
        next(error)
    }
}

export async function createTrabajo(req, res, next) {
    try {
        const { success, data } = validarTrabajo(req.body)
        if (!success) {
            return res.status(400).json({ message: "Faltan datos o hay datos inválidos" })
        }
        const nuevo = await trabajoService.createTrabajo(data)
        res.status(201).json(nuevo)
    } catch (error) {
        next(error)
    }
}

export async function actualizarTrabajo(req, res, next) {
    try {
        const { success, data } = validarTrabajoParcial(req.body)
        if (!success) {
            return res.status(400).json({ message: "Hay datos inválidos" })
        }
        const trabajo = await trabajoService.actualizarTrabajo(req.params.id, data)
        res.status(200).json(trabajo)
    } catch (error) {
        next(error)
    }
}

export async function eliminarTrabajo(req, res, next) {
    try {
        const resultado = await trabajoService.eliminarTrabajo(req.params.id)
        res.status(200).json(resultado)
    } catch (error) {
        next(error)
    }
}
