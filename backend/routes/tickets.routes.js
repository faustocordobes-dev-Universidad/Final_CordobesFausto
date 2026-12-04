import { Router } from "express"
import {
    getTickets,
    getTicket,
    createTicket,
    actualizarTicket,
    eliminarTicket,
} from "../controllers/tickets.controllers.js"
import validarToken from "../middlewares/token.validate.js"
import { validarRol } from "../middlewares/roles.validate.js"

const router = Router()

router.get("/", validarToken, validarRol("admin", "dev", "cliente"), getTickets)
router.get("/:id", validarToken, validarRol("admin", "dev", "cliente"), getTicket)
router.post("/", validarToken, validarRol("cliente"), createTicket)
router.patch("/:id", validarToken, validarRol("admin", "dev", "cliente"), actualizarTicket)
router.delete("/:id", validarToken, validarRol("admin"), eliminarTicket)

export default router
