import * as consultaService from "../services/consultas.services.js"
import { validarConsulta, validarConsultaParcial } from "../dtos/consultas.dto.js"

export async function getConsultas(req, res, next) {
    try {
        const consultas = await consultaService.getConsultas()
        res.status(200).json(consultas)
    } catch (error) {
        next(error)
    }
}

export async function getConsulta(req, res, next) {
    try {
        const consulta = await consultaService.getConsulta(req.params.id)
        res.status(200).json(consulta)
    } catch (error) {
        next(error)
    }
}

export async function createConsulta(req, res, next) {
    try {
        const { success, data } = validarConsulta(req.body)
        if (!success) {
            return res.status(400).json({ message: "Faltan datos o hay datos inválidos" })
        }
        const nueva = await consultaService.createConsulta(data)
        res.status(201).json(nueva)
    } catch (error) {
        next(error)
    }
}

export async function actualizarConsulta(req, res, next) {
    try {
        const { success, data } = validarConsultaParcial(req.body)
        if (!success) {
            return res.status(400).json({ message: "Hay datos inválidos" })
        }
        const consulta = await consultaService.actualizarConsulta(req.params.id, data)
        res.status(200).json(consulta)
    } catch (error) {
        next(error)
    }
}

export async function eliminarConsulta(req, res, next) {
    try {
        const resultado = await consultaService.eliminarConsulta(req.params.id)
        res.status(200).json(resultado)
    } catch (error) {
        next(error)
    }
}
