import * as solicitudService from "../services/solicitudes.services.js"
import { validarSolicitud, validarSolicitudParcial } from "../dtos/solicitudes.dto.js"

export async function getSolicitudes(req, res, next) {
    try {
        const solicitudes = await solicitudService.getSolicitudes(req.usuario)
        res.status(200).json(solicitudes)
    } catch (error) {
        next(error)
    }
}

export async function getSolicitud(req, res, next) {
    try {
        const solicitud = await solicitudService.getSolicitud(req.params.id)
        if (req.usuario.rol == "cliente" && solicitud.clienteId != req.usuario.id) {
            return res.status(403).json({ message: "No tenés permiso para ver esta solicitud" })
        }
        res.status(200).json(solicitud)
    } catch (error) {
        next(error)
    }
}

export async function createSolicitud(req, res, next) {
    try {
        const datos = { ...req.body, clienteId: req.usuario.id, clienteNombre: req.usuario.nombre }
        const { success, data } = validarSolicitud(datos)
        if (!success) {
            return res.status(400).json({ message: "Faltan datos o hay datos inválidos" })
        }
        const nueva = await solicitudService.createSolicitud(data)
        res.status(201).json(nueva)
    } catch (error) {
        next(error)
    }
}

export async function actualizarSolicitud(req, res, next) {
    try {
        const { success, data } = validarSolicitudParcial(req.body)
        if (!success) {
            return res.status(400).json({ message: "Hay datos inválidos" })
        }
        const solicitud = await solicitudService.actualizarSolicitud(req.params.id, data)
        res.status(200).json(solicitud)
    } catch (error) {
        next(error)
    }
}

export async function eliminarSolicitud(req, res, next) {
    try {
        const resultado = await solicitudService.eliminarSolicitud(req.params.id)
        res.status(200).json(resultado)
    } catch (error) {
        next(error)
    }
}
