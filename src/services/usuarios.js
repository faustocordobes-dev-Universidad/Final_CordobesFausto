import { getAll } from "./api"

export function login(email, password) {
    return getAll("usuarios").then((usuarios) => {
        const usuario = usuarios.find((u) => u.email === email && u.password === password)
        if (!usuario) throw new Error("Usuario o contraseña incorrectos")
        return {
            id: usuario.id,
            nombre: usuario.nombre,
            email: usuario.email,
            rol: usuario.rol,
        }
    })
}
