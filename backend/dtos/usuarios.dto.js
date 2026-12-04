import z from "zod"

const usuarioSchema = z.object({
    nombre: z.string().min(3),
    email: z.string().email(),
    password: z.string().min(4),
    rol: z.enum(["admin", "comercial", "dev", "contable", "cliente"]),
})

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(1),
})

export function validarUsuario(usuario) {
    return usuarioSchema.safeParse(usuario)
}

export function validarUsuarioParcial(usuario) {
    return usuarioSchema.partial().safeParse(usuario)
}

export function validarLogin(datos) {
    return loginSchema.safeParse(datos)
}
