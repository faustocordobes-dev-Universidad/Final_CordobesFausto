import { useEffect, useState } from "react"
import { getAll } from "../services/api"

export function useColeccion(coleccion) {
    const [datos, setDatos] = useState([])
    const [cargando, setCargando] = useState(true)

    useEffect(() => {
        getAll(coleccion)
            .then((resultado) => setDatos(resultado))
            .catch((err) => console.log(err))
            .finally(() => setCargando(false))
    }, [coleccion])

    return { datos, setDatos, cargando }
}
