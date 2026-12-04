import { Router } from "express"
import {
    getProspectos,
    getProspecto,
    createProspecto,
    actualizarProspecto,
    eliminarProspecto,
} from "../controllers/prospectos.controllers.js"
import validarToken from "../middlewares/token.validate.js"
import { validarRol } from "../middlewares/roles.validate.js"

const router = Router()

router.get("/", validarToken, validarRol("admin", "comercial"), getProspectos)
router.get("/:id", validarToken, validarRol("admin", "comercial"), getProspecto)
router.post("/", validarToken, validarRol("admin", "comercial"), createProspecto)
router.patch("/:id", validarToken, validarRol("admin", "comercial"), actualizarProspecto)
router.delete("/:id", validarToken, validarRol("admin", "comercial"), eliminarProspecto)

export default router
