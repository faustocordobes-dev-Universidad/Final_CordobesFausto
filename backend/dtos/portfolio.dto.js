import z from "zod"

const trabajoSchema = z.object({
    tipo: z.string().min(3),
    ejemplo: z.string().min(3),
    descripcion: z.string().min(5),
})

export function validarTrabajo(trabajo) {
    return trabajoSchema.safeParse(trabajo)
}

export function validarTrabajoParcial(trabajo) {
    return trabajoSchema.partial().safeParse(trabajo)
}
