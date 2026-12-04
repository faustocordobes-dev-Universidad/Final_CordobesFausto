import { Router } from "express"
import {
    getVencimientos,
    getVencimiento,
    createVencimiento,
    actualizarVencimiento,
    eliminarVencimiento,
} from "../controllers/vencimientos.controllers.js"
import validarToken from "../middlewares/token.validate.js"
import { validarRol } from "../middlewares/roles.validate.js"

const router = Router()

router.get("/", validarToken, validarRol("admin", "contable"), getVencimientos)
router.get("/:id", validarToken, validarRol("admin", "contable"), getVencimiento)
router.post("/", validarToken, validarRol("admin", "contable"), createVencimiento)
router.patch("/:id", validarToken, validarRol("admin", "contable"), actualizarVencimiento)
router.delete("/:id", validarToken, validarRol("admin", "contable"), eliminarVencimiento)

export default router
