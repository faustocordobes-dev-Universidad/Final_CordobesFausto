export default function PortfolioCard({ tipo, ejemplo, descripcion }) {
    return (
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
                Ejemplo: {ejemplo}
            </span>
            <h3 className="mt-4 text-xl font-semibold text-slate-800">{tipo}</h3>
            <p className="mt-2 text-sm text-slate-500">{descripcion}</p>
        </article>
    )
}
