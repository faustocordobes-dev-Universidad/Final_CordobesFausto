export function validarRol(...roles) {
    return (req, res, next) => {
        if (!roles.includes(req.usuario.rol)) {
            return res.status(403).json({ message: "No tenés permiso para hacer esto" })
        }
        next()
    }
}
