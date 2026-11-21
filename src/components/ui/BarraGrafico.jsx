export default function BarraGrafico({ etiqueta, valor, maximo, texto }) {
    const ancho = maximo > 0 ? (valor / maximo) * 100 : 0

    return (
        <div>
            <div className="mb-1 flex justify-between text-sm">
                <span>{etiqueta}</span>
                <span className="font-medium">{texto ?? valor}</span>
            </div>
            <div className="h-3 w-full rounded-full bg-slate-100">
                <div className="h-3 rounded-full bg-indigo-500" style={{ width: ancho + "%" }}></div>
            </div>
        </div>
    )
}
