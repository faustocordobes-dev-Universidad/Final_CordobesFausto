import { Router } from "express"
import {
    getServicios,
    getServicio,
    createServicio,
    actualizarServicio,
    eliminarServicio,
} from "../controllers/servicios.controllers.js"
import validarToken from "../middlewares/token.validate.js"
import { validarRol } from "../middlewares/roles.validate.js"

const router = Router()

router.get("/", getServicios)
router.get("/:id", getServicio)
router.post("/", validarToken, validarRol("admin"), createServicio)
router.patch("/:id", validarToken, validarRol("admin"), actualizarServicio)
router.delete("/:id", validarToken, validarRol("admin"), eliminarServicio)

export default router
