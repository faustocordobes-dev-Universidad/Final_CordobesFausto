import { formatearPrecio } from "../../utils/formato"

export default function OpcionServicio({ id, nombre, icono, precio, abonoMensual, seleccionado, onToggle }) {
    return (
        <label
            className={
                "flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition " +
                (seleccionado ? "border-indigo-500 bg-indigo-50" : "border-slate-200 bg-white hover:border-indigo-300")
            }
        >
            <input
                type="checkbox"
                className="h-4 w-4 accent-indigo-600"
                checked={seleccionado}
                onChange={() => onToggle(id)}
            />
            <span className="text-2xl">{icono}</span>
            <span className="flex-1">
                <span className="block font-medium">{nombre}</span>
                <span className="text-xs text-slate-500">+ {formatearPrecio(abonoMensual)} / mes</span>
            </span>
            <span className="font-semibold text-indigo-700">{formatearPrecio(precio)}</span>
        </label>
    )
}
