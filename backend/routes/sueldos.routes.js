import { Router } from "express"
import {
    getSueldos,
    getSueldo,
    createSueldo,
    actualizarSueldo,
    eliminarSueldo,
} from "../controllers/sueldos.controllers.js"
import validarToken from "../middlewares/token.validate.js"
import { validarRol } from "../middlewares/roles.validate.js"

const router = Router()

router.get("/", validarToken, validarRol("admin", "contable"), getSueldos)
router.get("/:id", validarToken, validarRol("admin", "contable"), getSueldo)
router.post("/", validarToken, validarRol("admin", "contable"), createSueldo)
router.patch("/:id", validarToken, validarRol("admin", "contable"), actualizarSueldo)
router.delete("/:id", validarToken, validarRol("admin", "contable"), eliminarSueldo)

export default router
