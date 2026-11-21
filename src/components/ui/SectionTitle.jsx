export default function SectionTitle({ titulo, subtitulo }) {
    return (
        <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-slate-800 sm:text-4xl">{titulo}</h1>
            {subtitulo && <p className="mt-2 text-slate-500">{subtitulo}</p>}
        </div>
    )
}
