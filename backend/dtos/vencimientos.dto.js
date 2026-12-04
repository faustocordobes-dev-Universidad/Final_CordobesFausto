import z from "zod"

const vencimientoSchema = z.object({
    titulo: z.string().min(3),
    organismo: z.string().min(2),
    fecha: z.string(),
    monto: z.number().int().nonnegative(),
    estado: z.enum(["pendiente", "pagado"]),
})

export function validarVencimiento(vencimiento) {
    return vencimientoSchema.safeParse(vencimiento)
}

export function validarVencimientoParcial(vencimiento) {
    return vencimientoSchema.partial().safeParse(vencimiento)
}
