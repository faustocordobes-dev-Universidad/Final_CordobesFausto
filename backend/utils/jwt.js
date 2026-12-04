import jwt from "jsonwebtoken"
import { environment } from "../config/environment.js"

export function generarToken(payload) {
    return jwt.sign(payload, environment.JWT_SECRET, { expiresIn: environment.JWT_EXPIRES_IN })
}

export function verificarToken(token) {
    return jwt.verify(token, environment.JWT_SECRET)
}
