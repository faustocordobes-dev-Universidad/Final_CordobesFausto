import { Router } from "express"
import {
    getProyectos,
    getProyecto,
    createProyecto,
    actualizarProyecto,
    eliminarProyecto,
} from "../controllers/proyectos.controllers.js"
import validarToken from "../middlewares/token.validate.js"
import { validarRol } from "../middlewares/roles.validate.js"

const router = Router()

router.get("/", validarToken, validarRol("admin", "comercial", "dev", "contable", "cliente"), getProyectos)
router.get("/:id", validarToken, validarRol("admin", "comercial", "dev", "contable", "cliente"), getProyecto)
router.post("/", validarToken, validarRol("admin", "comercial"), createProyecto)
router.patch("/:id", validarToken, validarRol("admin", "dev"), actualizarProyecto)
router.delete("/:id", validarToken, validarRol("admin"), eliminarProyecto)

export default router
