export default function Buscador({ placeholder, onChange }) {
    return (
        <input
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-200 sm:w-72"
            type="text"
            placeholder={placeholder}
            onChange={(e) => onChange(e.target.value)}
        />
    )
}
