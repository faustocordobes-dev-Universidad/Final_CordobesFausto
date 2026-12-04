import { call } from "./api"

export function login(email, password) {
    return call("/usuarios/login", "POST", { email, password }).then((datos) => ({
        ...datos.usuario,
        token: datos.token,
    }))
}
