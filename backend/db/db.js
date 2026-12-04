import { Pool } from "pg"
import { environment } from "../config/environment.js"

const pool = new Pool({
    user: environment.DB_USER,
    host: environment.DB_HOST,
    database: environment.DB_NAME,
    password: environment.DB_PASSWORD,
    port: environment.DB_PORT,
    ssl: environment.DB_SSL == "true" ? { rejectUnauthorized: false } : false,
    max: 10,
    idleTimeoutMillis: 30000,
})

pool.query("SELECT NOW()")
    .then(() => console.log("Conectado a la base de datos"))
    .catch((err) => console.log("Error al conectar a la base de datos", err.message))

export default pool
