import z from "zod"

const ticketSchema = z.object({
    clienteId: z.number().int(),
    clienteNombre: z.string().min(2),
    proyectoId: z.number().int().nullable(),
    proyectoNombre: z.string(),
    asunto: z.string().min(3),
    descripcion: z.string().min(5),
    prioridad: z.enum(["baja", "media", "alta"]),
    estado: z.enum(["abierto", "en curso", "resuelto"]),
    fecha: z.string(),
    respuestas: z.array(z.object({ autor: z.string(), texto: z.string(), fecha: z.string() })),
})

export function validarTicket(ticket) {
    return ticketSchema.safeParse(ticket)
}

export function validarTicketParcial(ticket) {
    return ticketSchema.partial().safeParse(ticket)
}
