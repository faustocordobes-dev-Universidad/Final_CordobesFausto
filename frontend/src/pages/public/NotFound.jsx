import { Link } from "react-router"

export default function NotFound() {
    return (
        <section className="py-20 text-center">
            <p className="text-6xl font-bold text-indigo-600">404</p>
            <p className="mt-4 text-slate-500">La página que buscás no existe.</p>
            <Link
                to="/"
                className="mt-6 inline-block rounded-lg bg-indigo-600 px-5 py-2 text-white hover:bg-indigo-700"
            >
                Volver al inicio
            </Link>
        </section>
    )
}
