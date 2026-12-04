import z from "zod"

const consultaSchema = z.object({
    nombre: z.string().min(2),
    email: z.string().email(),
    mensaje: z.string().min(5),
    fecha: z.string(),
    leida: z.boolean(),
})

export function validarConsulta(consulta) {
    return consultaSchema.safeParse(consulta)
}

export function validarConsultaParcial(consulta) {
    return consultaSchema.partial().safeParse(consulta)
}
