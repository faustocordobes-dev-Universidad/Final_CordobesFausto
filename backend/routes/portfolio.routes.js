import { Router } from "express"
import {
    getPortfolio,
    getTrabajo,
    createTrabajo,
    actualizarTrabajo,
    eliminarTrabajo,
} from "../controllers/portfolio.controllers.js"
import validarToken from "../middlewares/token.validate.js"
import { validarRol } from "../middlewares/roles.validate.js"

const router = Router()

router.get("/", getPortfolio)
router.get("/:id", getTrabajo)
router.post("/", validarToken, validarRol("admin"), createTrabajo)
router.patch("/:id", validarToken, validarRol("admin"), actualizarTrabajo)
router.delete("/:id", validarToken, validarRol("admin"), eliminarTrabajo)

export default router
