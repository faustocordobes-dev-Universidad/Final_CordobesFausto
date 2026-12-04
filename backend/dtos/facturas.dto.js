import z from "zod"

const facturaSchema = z.object({
    numero: z.string().min(5),
    clienteNombre: z.string().min(2),
    concepto: z.string().min(3),
    monto: z.number().int().positive(),
    fecha: z.string(),
    vencimiento: z.string(),
    estado: z.enum(["pendiente", "cobrada"]),
})

export function validarFactura(factura) {
    return facturaSchema.safeParse(factura)
}

export function validarFacturaParcial(factura) {
    return facturaSchema.partial().safeParse(factura)
}
