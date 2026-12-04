import { Router } from "express"
import {
    getFacturas,
    getFactura,
    createFactura,
    actualizarFactura,
    eliminarFactura,
} from "../controllers/facturas.controllers.js"
import validarToken from "../middlewares/token.validate.js"
import { validarRol } from "../middlewares/roles.validate.js"

const router = Router()

router.get("/", validarToken, validarRol("admin", "contable"), getFacturas)
router.get("/:id", validarToken, validarRol("admin", "contable"), getFactura)
router.post("/", validarToken, validarRol("admin", "contable"), createFactura)
router.patch("/:id", validarToken, validarRol("admin", "contable"), actualizarFactura)
router.delete("/:id", validarToken, validarRol("admin", "contable"), eliminarFactura)

export default router
