export default function ServicioForm({ data, updateData, handleSubmit, editando, cancelar }) {
    const claseInput =
        "w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-200"

    return (
        <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold">{editando ? "Editar servicio" : "Nuevo servicio"}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
                <input
                    className={claseInput}
                    name="nombre"
                    placeholder="Nombre"
                    value={data.nombre}
                    onChange={updateData}
                />
                <input
                    className={claseInput}
                    name="icono"
                    placeholder="Ícono (emoji)"
                    value={data.icono}
                    onChange={updateData}
                />
                <input
                    className={claseInput}
                    name="precio"
                    type="number"
                    min="0"
                    placeholder="Precio"
                    value={data.precio}
                    onChange={updateData}
                />
                <input
                    className={claseInput}
                    name="abonoMensual"
                    type="number"
                    min="0"
                    placeholder="Abono mensual"
                    value={data.abonoMensual}
                    onChange={updateData}
                />
                <textarea
                    className={claseInput + " sm:col-span-2"}
                    name="descripcion"
                    rows="3"
                    placeholder="Descripción"
                    value={data.descripcion}
                    onChange={updateData}
                />
            </div>
            <div className="mt-4 flex gap-3">
                <button
                    className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
                    type="submit"
                >
                    {editando ? "Guardar cambios" : "Crear servicio"}
                </button>
                {editando && (
                    <button
                        className="rounded-lg border border-slate-300 px-4 py-2 font-medium hover:bg-slate-100"
                        type="button"
                        onClick={cancelar}
                    >
                        Cancelar
                    </button>
                )}
            </div>
        </form>
    )
}
