import express from "express"
import cors from "cors"
import path from "path"
import __dirname from "./dirname.js"
import { environment } from "./config/environment.js"
import { errorHandler } from "./middlewares/errorHandler.js"
import usuariosRoutes from "./routes/usuarios.routes.js"
import serviciosRoutes from "./routes/servicios.routes.js"
import portfolioRoutes from "./routes/portfolio.routes.js"
import proyectosRoutes from "./routes/proyectos.routes.js"
import solicitudesRoutes from "./routes/solicitudes.routes.js"
import prospectosRoutes from "./routes/prospectos.routes.js"
import consultasRoutes from "./routes/consultas.routes.js"
import sueldosRoutes from "./routes/sueldos.routes.js"
import facturasRoutes from "./routes/facturas.routes.js"
import vencimientosRoutes from "./routes/vencimientos.routes.js"
import ticketsRoutes from "./routes/tickets.routes.js"

const app = express()

app.use(
    cors({
        origin: [environment.FRONT_URL],
        methods: ["GET", "POST", "PATCH", "DELETE"],
    }),
)
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static(path.join(__dirname, "public")))

app.use("/api/usuarios", usuariosRoutes)
app.use("/api/servicios", serviciosRoutes)
app.use("/api/portfolio", portfolioRoutes)
app.use("/api/proyectos", proyectosRoutes)
app.use("/api/solicitudes", solicitudesRoutes)
app.use("/api/prospectos", prospectosRoutes)
app.use("/api/consultas", consultasRoutes)
app.use("/api/sueldos", sueldosRoutes)
app.use("/api/facturas", facturasRoutes)
app.use("/api/vencimientos", vencimientosRoutes)
app.use("/api/tickets", ticketsRoutes)

app.use((req, res) => {
    res.status(404).json({ message: "La ruta " + req.originalUrl + " no existe" })
})

app.use(errorHandler)

app.listen(environment.PORT, () => console.log("API funcionando en http://localhost:" + environment.PORT))
