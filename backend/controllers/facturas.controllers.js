import * as facturaService from "../services/facturas.services.js"
import { validarFactura, validarFacturaParcial } from "../dtos/facturas.dto.js"

export async function getFacturas(req, res, next) {
    try {
        const facturas = await facturaService.getFacturas()
        res.status(200).json(facturas)
    } catch (error) {
        next(error)
    }
}

export async function getFactura(req, res, next) {
    try {
        const factura = await facturaService.getFactura(req.params.id)
        res.status(200).json(factura)
    } catch (error) {
        next(error)
    }
}

export async function createFactura(req, res, next) {
    try {
        const { success, data } = validarFactura(req.body)
        if (!success) {
            return res.status(400).json({ message: "Faltan datos o hay datos inválidos" })
        }
        const nueva = await facturaService.createFactura(data)
        res.status(201).json(nueva)
    } catch (error) {
        next(error)
    }
}

export async function actualizarFactura(req, res, next) {
    try {
        const { success, data } = validarFacturaParcial(req.body)
        if (!success) {
            return res.status(400).json({ message: "Hay datos inválidos" })
        }
        const factura = await facturaService.actualizarFactura(req.params.id, data)
        res.status(200).json(factura)
    } catch (error) {
        next(error)
    }
}

export async function eliminarFactura(req, res, next) {
    try {
        const resultado = await facturaService.eliminarFactura(req.params.id)
        res.status(200).json(resultado)
    } catch (error) {
        next(error)
    }
}
