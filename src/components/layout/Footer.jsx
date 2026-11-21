export default function Footer() {
    return (
        <footer className="border-t border-slate-200 bg-white">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-slate-500 sm:flex-row">
                <p>© {new Date().getFullYear()} F-C Web Studio · Propiedad de Cordobes Fausto</p>
                <a
                    href="https://wa.me/5492944242906"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg bg-green-500 px-4 py-2 font-medium text-white transition hover:bg-green-600"
                >
                    Contactar por WhatsApp
                </a>
            </div>
        </footer>
    )
}
