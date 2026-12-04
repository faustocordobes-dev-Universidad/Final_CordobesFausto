import * as ticketService from "../services/tickets.services.js"
import { validarTicket, validarTicketParcial } from "../dtos/tickets.dto.js"

export async function getTickets(req, res, next) {
    try {
        const tickets = await ticketService.getTickets(req.usuario)
        res.status(200).json(tickets)
    } catch (error) {
        next(error)
    }
}

export async function getTicket(req, res, next) {
    try {
        const ticket = await ticketService.getTicket(req.params.id)
        if (req.usuario.rol == "cliente" && ticket.clienteId != req.usuario.id) {
            return res.status(403).json({ message: "No tenés permiso para ver este ticket" })
        }
        res.status(200).json(ticket)
    } catch (error) {
        next(error)
    }
}

export async function createTicket(req, res, next) {
    try {
        const datos = { ...req.body, clienteId: req.usuario.id, clienteNombre: req.usuario.nombre }
        const { success, data } = validarTicket(datos)
        if (!success) {
            return res.status(400).json({ message: "Faltan datos o hay datos inválidos" })
        }
        const nuevo = await ticketService.createTicket(data)
        res.status(201).json(nuevo)
    } catch (error) {
        next(error)
    }
}

export async function actualizarTicket(req, res, next) {
    try {
        const { success, data } = validarTicketParcial(req.body)
        if (!success) {
            return res.status(400).json({ message: "Hay datos inválidos" })
        }
        if (req.usuario.rol == "cliente") {
            const ticket = await ticketService.getTicket(req.params.id)
            if (ticket.clienteId != req.usuario.id) {
                return res.status(403).json({ message: "No tenés permiso para modificar este ticket" })
            }
        }
        const ticket = await ticketService.actualizarTicket(req.params.id, data)
        res.status(200).json(ticket)
    } catch (error) {
        next(error)
    }
}

export async function eliminarTicket(req, res, next) {
    try {
        const resultado = await ticketService.eliminarTicket(req.params.id)
        res.status(200).json(resultado)
    } catch (error) {
        next(error)
    }
}
