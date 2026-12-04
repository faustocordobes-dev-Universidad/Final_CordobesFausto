import { useColeccion } from "../../hooks/useColeccion"
import PortfolioCard from "../../components/ui/PortfolioCard"
import SectionTitle from "../../components/ui/SectionTitle"

export default function Portfolio() {
    const { datos: portfolio } = useColeccion("portfolio")

    return (
        <section>
            <SectionTitle titulo="Portfolio" subtitulo="Algunos tipos de productos que ya desarrollamos." />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {portfolio.map((trabajo) => (
                    <PortfolioCard key={trabajo.id} {...trabajo} />
                ))}
            </div>
        </section>
    )
}
