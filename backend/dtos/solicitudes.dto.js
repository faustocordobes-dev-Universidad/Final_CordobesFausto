import z from "zod"

const solicitudSchema = z.object({
    clienteId: z.number().int(),
    clienteNombre: z.string().min(2),
    servicios: z.array(z.string()).min(1),
    extras: z.array(z.string()),
    urgente: z.boolean().optional(),
    total: z.number().int().nonnegative(),
    abonoMensual: z.number().int().nonnegative(),
    comentario: z.string().optional(),
    estado: z.enum(["pendiente", "aprobada", "rechazada"]),
    fecha: z.string(),
})

export function validarSolicitud(solicitud) {
    return solicitudSchema.safeParse(solicitud)
}

export function validarSolicitudParcial(solicitud) {
    return solicitudSchema.partial().safeParse(solicitud)
}
