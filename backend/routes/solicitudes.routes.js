import { Router } from "express"
import {
    getSolicitudes,
    getSolicitud,
    createSolicitud,
    actualizarSolicitud,
    eliminarSolicitud,
} from "../controllers/solicitudes.controllers.js"
import validarToken from "../middlewares/token.validate.js"
import { validarRol } from "../middlewares/roles.validate.js"

const router = Router()

router.get("/", validarToken, validarRol("admin", "comercial", "cliente"), getSolicitudes)
router.get("/:id", validarToken, validarRol("admin", "comercial", "cliente"), getSolicitud)
router.post("/", validarToken, validarRol("cliente"), createSolicitud)
router.patch("/:id", validarToken, validarRol("admin", "comercial"), actualizarSolicitud)
router.delete("/:id", validarToken, validarRol("admin"), eliminarSolicitud)

export default router
