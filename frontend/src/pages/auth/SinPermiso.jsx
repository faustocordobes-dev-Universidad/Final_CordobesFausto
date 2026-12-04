import { Link } from "react-router"

export default function SinPermiso() {
    return (
        <section className="py-20 text-center">
            <p className="text-6xl">🔒</p>
            <h1 className="mt-4 text-2xl font-semibold">No tenés permiso para ver esta sección</h1>
            <Link
                to="/panel"
                className="mt-6 inline-block rounded-lg bg-indigo-600 px-5 py-2 text-white hover:bg-indigo-700"
            >
                Volver a mi panel
            </Link>
        </section>
    )
}
