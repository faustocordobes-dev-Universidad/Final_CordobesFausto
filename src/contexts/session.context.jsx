import { createContext, useContext, useState } from "react"

export const sessionContext = createContext()

export function SessionContext() {
    return useContext(sessionContext)
}

export function useLogin() {
    const { onLogin } = SessionContext()
    return onLogin
}

export function useLogout() {
    const { onLogout } = SessionContext()
    return onLogout
}

export function useUsuario() {
    const { usuario } = SessionContext()
    return usuario
}

export function SessionProvider({ children }) {
    const [usuario, setUsuario] = useState(JSON.parse(localStorage.getItem("usuario")) ?? null)

    const onLogin = (usuario) => {
        localStorage.setItem("usuario", JSON.stringify(usuario))
        setUsuario(usuario)
    }

    const onLogout = () => {
        localStorage.removeItem("usuario")
        setUsuario(null)
    }

    return <sessionContext.Provider value={{ usuario, onLogin, onLogout }}>{children}</sessionContext.Provider>
}
