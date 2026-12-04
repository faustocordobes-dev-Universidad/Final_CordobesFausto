import { verificarToken } from "../utils/jwt.js"

const validarToken = (req, res, next) => {
    try {
        const token = req.headers["authorization"]?.split(" ")[1]
        if (!token) {
            return res.status(401).json({ message: "Acceso denegado, falta el token" })
        }
        req.usuario = verificarToken(token)
        next()
    } catch (error) {
        return res.status(401).json({ message: "Token inválido o vencido" })
    }
}

export default validarToken
