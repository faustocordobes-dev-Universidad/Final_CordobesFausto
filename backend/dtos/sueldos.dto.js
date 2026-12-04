import z from "zod"

const sueldoSchema = z.object({
    empleadoId: z.number().int(),
    empleadoNombre: z.string().min(2),
    periodo: z.string().length(7),
    sueldoBase: z.number().int().nonnegative(),
    extras: z.number().int().nonnegative(),
    descuentos: z.number().int().nonnegative(),
    estado: z.enum(["pendiente", "pagado"]),
})

export function validarSueldo(sueldo) {
    return sueldoSchema.safeParse(sueldo)
}

export function validarSueldoParcial(sueldo) {
    return sueldoSchema.partial().safeParse(sueldo)
}
