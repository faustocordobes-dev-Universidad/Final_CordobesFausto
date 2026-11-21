import { formatearPrecio } from "../../utils/formato"

export default function ServicioFila({ id, nombre, icono, precio, abonoMensual, handleEdit, handleDelete }) {
    return (
        <tr className="border-t border-slate-100">
            <td className="p-3 text-2xl">{icono}</td>
            <td className="p-3 font-medium">{nombre}</td>
            <td className="p-3">{formatearPrecio(precio)}</td>
            <td className="p-3 text-slate-500">{formatearPrecio(abonoMensual)}</td>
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
