import { portfolio } from "../../data/portfolio"
import PortfolioCard from "../../components/ui/PortfolioCard"
import SectionTitle from "../../components/ui/SectionTitle"

export default function Portfolio() {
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
