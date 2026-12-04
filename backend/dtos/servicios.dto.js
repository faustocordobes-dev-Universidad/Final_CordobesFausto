import z from "zod"

const servicioSchema = z.object({
    nombre: z.string().min(3),
    descripcion: z.string().min(5),
    precio: z.number().int().nonnegative(),
    abonoMensual: z.number().int().nonnegative(),
    icono: z.string().optional(),
})

export function validarServicio(servicio) {
    return servicioSchema.safeParse(servicio)
}

export function validarServicioParcial(servicio) {
    return servicioSchema.partial().safeParse(servicio)
}
