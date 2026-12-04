import { ROLE_LABELS } from "../../utils/roles"

const colores = {
    admin: "bg-purple-100 text-purple-700",
    comercial: "bg-amber-100 text-amber-700",
    dev: "bg-sky-100 text-sky-700",
    contable: "bg-emerald-100 text-emerald-700",
    cliente: "bg-slate-100 text-slate-700",
}

export default function UsuarioFila({ id, nombre, email, rol, handleEdit, handleDelete }) {
    return (
        <tr className="border-t border-slate-100">
            <td className="p-3 font-medium">{nombre}</td>
            <td className="p-3 text-slate-500">{email}</td>
            <td className="p-3">
                <span className={"rounded-full px-3 py-1 text-xs font-medium " + colores[rol]}>{ROLE_LABELS[rol]}</span>
            </td>
            <td className="p-3 text-right">
                <button onClick={() => handleEdit(id)} className="m-1 font-medium text-amber-700 hover:text-amber-900">
                    Editar
                </button>
                <button onClick={() => handleDelete(id)} className="m-1 font-medium text-red-700 hover:text-red-900">
                    Eliminar
                </button>
            </td>
        </tr>
    )
}
