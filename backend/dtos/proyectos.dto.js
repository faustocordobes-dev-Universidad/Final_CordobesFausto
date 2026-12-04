import z from "zod"

const proyectoSchema = z.object({
    nombre: z.string().min(3),
    clienteId: z.number().int().nullable(),
    clienteNombre: z.string().min(2),
    devId: z.number().int().nullable(),
    devNombre: z.string(),
    servicios: z.array(z.string()),
    total: z.number().int().nonnegative(),
    abonoMensual: z.number().int().nonnegative(),
    etapa: z.enum(["diseno", "desarrollo", "revision", "entregado"]),
    fechaInicio: z.string(),
})

export function validarProyecto(proyecto) {
    return proyectoSchema.safeParse(proyecto)
}

export function validarProyectoParcial(proyecto) {
    return proyectoSchema.partial().safeParse(proyecto)
}
