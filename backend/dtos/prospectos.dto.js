import z from "zod"

const prospectoSchema = z.object({
    local: z.string().min(2),
    rubro: z.string().min(2),
    contacto: z.string().min(3),
    telefono: z.string().optional(),
    estado: z.enum(["nuevo", "contactado", "interesado", "cerrado", "perdido"]),
    proximoSeguimiento: z.string().optional(),
    notas: z.string().optional(),
})

export function validarProspecto(prospecto) {
    return prospectoSchema.safeParse(prospecto)
}

export function validarProspectoParcial(prospecto) {
    return prospectoSchema.partial().safeParse(prospecto)
}
