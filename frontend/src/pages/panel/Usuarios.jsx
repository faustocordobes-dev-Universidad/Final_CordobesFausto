import { useEffect, useState } from "react"
import { toast } from "react-toastify"
import { getAll, create, update, remove } from "../../services/api"
import { useModal } from "../../contexts/modal.context"
import { useUsuario } from "../../contexts/session.context"
import UsuarioForm from "../../components/usuarios/UsuarioForm"
import UsuarioFila from "../../components/usuarios/UsuarioFila"
import Buscador from "../../components/ui/Buscador"

const vacio = { nombre: "", email: "", password: "", rol: "" }

export default function Usuarios() {
    const [usuarios, setUsuarios] = useState([])
    const [data, setData] = useState(vacio)
    const [selectedUser, setSelectedUser] = useState(null)
    const [search, setSearch] = useState("")
    const { openModal } = useModal()
    const usuarioLogueado = useUsuario()

    useEffect(() => {
        getAll("usuarios")
            .then((datos) => setUsuarios(datos))
            .catch((err) => console.log(err))
    }, [])

    const updateData = (e) => {
        const { name, value } = e.target
        setData({ ...data, [name]: value })
    }

    const cancelar = () => {
        setSelectedUser(null)
        setData(vacio)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const { nombre, email, password, rol } = data

        if (!nombre || !email || !rol || (!password && !selectedUser)) {
            toast.error("Todos los campos son obligatorios")
            return
        }

        const repetido = usuarios.find((u) => u.email === email && u.id !== selectedUser?.id)
        if (repetido) {
            toast.error("Ya existe un usuario con ese email")
            return
        }

        if (selectedUser) {
            const cambios = password ? { nombre, email, password, rol } : { nombre, email, rol }
            update("usuarios", selectedUser.id, cambios)
                .then((usuario) => {
                    setUsuarios(usuarios.map((u) => (u.id === usuario.id ? usuario : u)))
                    toast.success("Usuario actualizado")
                    cancelar()
                })
                .catch((err) => console.log(err))
            return
        }

        create("usuarios", { nombre, email, password, rol })
            .then((usuario) => {
                setUsuarios([...usuarios, usuario])
                toast.success("Usuario creado")
                cancelar()
            })
            .catch((err) => console.log(err))
    }

    const handleEdit = (id) => {
        const usuario = usuarios.find((u) => u.id === id)
        setSelectedUser(usuario)
        setData({
            nombre: usuario.nombre,
            email: usuario.email,
            password: "",
            rol: usuario.rol,
        })
    }

    const handleDelete = async (id) => {
        if (id === usuarioLogueado.id) {
            toast.error("No podés eliminar tu propio usuario")
            return
        }

        const isConfirmed = await openModal({
            title: "Eliminar usuario",
            text: "¿Seguro que querés eliminar este usuario?",
        })

        if (isConfirmed) {
            remove("usuarios", id)
                .then(() => {
                    setUsuarios(usuarios.filter((u) => u.id !== id))
                    toast.success("Usuario eliminado")
                })
                .catch((err) => console.log(err))
        }
    }

    const filtrados = usuarios.filter(
        (u) =>
            u.nombre.toLowerCase().includes(search.toLowerCase()) ||
            u.email.toLowerCase().includes(search.toLowerCase()),
    )

    return (
        <section className="space-y-6">
            <h1 className="text-2xl font-bold">Usuarios</h1>

            <UsuarioForm
                data={data}
                updateData={updateData}
                handleSubmit={handleSubmit}
                editando={selectedUser !== null}
                cancelar={cancelar}
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-slate-500">{filtrados.length} usuarios</p>
                <Buscador placeholder="Buscar por nombre o email" onChange={setSearch} />
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full min-w-160">
                    <thead className="bg-slate-100 text-left text-sm text-slate-700">
                        <tr>
                            <th className="p-3">Nombre</th>
                            <th className="p-3">Email</th>
                            <th className="p-3">Rol</th>
                            <th className="p-3 text-right">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtrados.map((usuario) => (
                            <UsuarioFila
                                key={usuario.id}
                                id={usuario.id}
                                nombre={usuario.nombre}
                                email={usuario.email}
                                rol={usuario.rol}
                                handleEdit={handleEdit}
                                handleDelete={handleDelete}
                            />
                        ))}
                    </tbody>
                </table>
                {filtrados.length === 0 && <p className="p-6 text-center text-slate-500">No se encontraron usuarios</p>}
            </div>
        </section>
    )
}
