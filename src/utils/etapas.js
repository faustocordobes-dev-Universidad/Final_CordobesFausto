export const ETAPAS = ["diseno", "desarrollo", "revision", "entregado"]

export const ETAPA_LABELS = {
    diseno: "Diseño",
    desarrollo: "Desarrollo",
    revision: "Revisión",
    entregado: "Entregado",
}

export const progreso = (etapa) => ((ETAPAS.indexOf(etapa) + 1) / ETAPAS.length) * 100
