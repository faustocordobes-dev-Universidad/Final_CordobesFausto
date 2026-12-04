import { toast } from "react-toastify"

export const URL_API = "http://localhost:3000/api"

export function call(uri, method = "GET", body = undefined) {
    const usuario = JSON.parse(localStorage.getItem("usuario"))
    return fetch(URL_API + uri, {
        headers: {
            "Content-type": "application/json",
            Authorization: "Bearer " + usuario?.token,
        },
        method: method,
        body: JSON.stringify(body),
    }).then((res) =>
        res.json().then((datos) => {
            if (res.status == 401 && usuario) {
                localStorage.removeItem("usuario")
                window.location.href = "/login"
            }
            if (!res.ok) {
                toast.error(datos.message)
                throw new Error(datos.message)
            }
            return datos
        }),
    )
}

export function getAll(coleccion) {
    return call("/" + coleccion)
}

export function getById(coleccion, id) {
    return call("/" + coleccion + "/" + id)
}

export function create(coleccion, nuevo) {
    return call("/" + coleccion, "POST", nuevo)
}

export function update(coleccion, id, cambios) {
    return call("/" + coleccion + "/" + id, "PATCH", cambios)
}

export function remove(coleccion, id) {
    return call("/" + coleccion + "/" + id, "DELETE")
}
