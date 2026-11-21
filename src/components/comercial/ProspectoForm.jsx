export const estadosProspecto = ["nuevo", "contactado", "interesado", "cerrado", "perdido"]

export default function ProspectoForm({ data, updateData, handleSubmit, editando, cancelar }) {
    const claseInput =
        "w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-200"

    return (
        <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold">{editando ? "Editar prospecto" : "Nuevo prospecto"}</h2>
            <div className="grid gap-4 sm:grid-cols-3">
                <input
                    className={claseInput}
                    name="local"
                    placeholder="Nombre del local"
                    value={data.local}
                    onChange={updateData}
                />
                <input
                    className={claseInput}
                    name="rubro"
                    placeholder="Rubro"
                    value={data.rubro}
                    onChange={updateData}
                />
                <input
                    className={claseInput}
                    name="contacto"
                    type="email"
                    placeholder="Email"
                    value={data.contacto}
                    onChange={updateData}
                />
                <input
                    className={claseInput}
                    name="telefono"
                    placeholder="Teléfono"
                    value={data.telefono}
                    onChange={updateData}
                />
                <select className={claseInput + " capitalize"} name="estado" value={data.estado} onChange={updateData}>
                    {estadosProspecto.map((e) => (
                        <option key={e} value={e}>
                            {e}
                        </option>
                    ))}
                </select>
                <label className="text-sm text-slate-500">
                    Próximo seguimiento
                    <input
                        className={claseInput}
                        name="proximoSeguimiento"
                        type="date"
                        value={data.proximoSeguimiento}
                        onChange={updateData}
                    />
                </label>
                <textarea
                    className={claseInput + " sm:col-span-3"}
                    name="notas"
                    rows="2"
                    placeholder="Notas"
                    value={data.notas}
                    onChange={updateData}
                />
            </div>
            <div className="mt-4 flex gap-3">
                <button
                    className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
                    type="submit"
                >
                    {editando ? "Guardar cambios" : "Agregar prospecto"}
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
