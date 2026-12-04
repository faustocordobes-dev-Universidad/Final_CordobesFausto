import { Router } from "express"
import {
    getUsuarios,
    getUsuario,
    createUsuario,
    actualizarUsuario,
    eliminarUsuario,
    loginUsuario,
    perfilUsuario,
} from "../controllers/usuarios.controllers.js"
import validarToken from "../middlewares/token.validate.js"
import { validarRol } from "../middlewares/roles.validate.js"

const router = Router()

router.post("/login", loginUsuario)
router.get("/perfil", validarToken, perfilUsuario)

router.get("/", validarToken, validarRol("admin", "comercial", "contable"), getUsuarios)
router.get("/:id", validarToken, validarRol("admin"), getUsuario)
router.post("/", validarToken, validarRol("admin", "comercial"), createUsuario)
router.patch("/:id", validarToken, validarRol("admin"), actualizarUsuario)
router.delete("/:id", validarToken, validarRol("admin"), eliminarUsuario)

export default router
