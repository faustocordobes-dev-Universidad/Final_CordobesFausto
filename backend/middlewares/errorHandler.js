export function errorHandler(error, req, res, next) {
    console.log(error.message)
    res.status(error.status || 500).json({
        message: error.status ? error.message : "Error interno del servidor",
        status: error.status || 500,
    })
}
