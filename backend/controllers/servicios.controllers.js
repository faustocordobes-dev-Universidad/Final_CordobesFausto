import * as servicioService from "../services/servicios.services.js"
import { validarServicio, validarServicioParcial } from "../dtos/servicios.dto.js"

export async function getServicios(req, res, next) {
    try {
        const servicios = await servicioService.getServicios()
        res.status(200).json(servicios)
    } catch (error) {
        next(error)
    }
}

export async function getServicio(req, res, next) {
    try {
        const servicio = await servicioService.getServicio(req.params.id)
        res.status(200).json(servicio)
    } catch (error) {
        next(error)
    }
}

export async function createServicio(req, res, next) {
    try {
        const { success, data } = validarServicio(req.body)
        if (!success) {
            return res.status(400).json({ message: "Faltan datos o hay datos inválidos" })
        }
        const nuevo = await servicioService.createServicio(data)
        res.status(201).json(nuevo)
    } catch (error) {
        next(error)
    }
}

export async function actualizarServicio(req, res, next) {
    try {
        const { success, data } = validarServicioParcial(req.body)
        if (!success) {
            return res.status(400).json({ message: "Hay datos inválidos" })
        }
        const servicio = await servicioService.actualizarServicio(req.params.id, data)
        res.status(200).json(servicio)
    } catch (error) {
        next(error)
    }
}

export async function eliminarServicio(req, res, next) {
    try {
        const resultado = await servicioService.eliminarServicio(req.params.id)
        res.status(200).json(resultado)
    } catch (error) {
        next(error)
    }
}
