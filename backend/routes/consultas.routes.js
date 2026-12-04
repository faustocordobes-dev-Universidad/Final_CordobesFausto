import { Router } from "express"
import {
    getConsultas,
    getConsulta,
    createConsulta,
    actualizarConsulta,
    eliminarConsulta,
} from "../controllers/consultas.controllers.js"
import validarToken from "../middlewares/token.validate.js"
import { validarRol } from "../middlewares/roles.validate.js"

const router = Router()

router.get("/", validarToken, validarRol("admin", "comercial"), getConsultas)
router.get("/:id", validarToken, validarRol("admin", "comercial"), getConsulta)
router.post("/", createConsulta)
router.patch("/:id", validarToken, validarRol("admin", "comercial"), actualizarConsulta)
router.delete("/:id", validarToken, validarRol("admin", "comercial"), eliminarConsulta)

export default router
