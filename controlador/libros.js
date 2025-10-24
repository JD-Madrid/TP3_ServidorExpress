import servicio from "../servicio/libros.js"

const obtenerLibros = async (req, res) => {
    const libros = await servicio.obtenerLibros()
    res.json(libros)
}

const obtenerLibrosPorId = async (req, res) => {
    const { id } = req.params
    const libro = await servicio.obtenerLibrosPorId(id)
    res.json(libro || {})
}

const guardarLibro = async (req, res) => {
    const libro = await servicio.guardarLibro(req.body)
    res.json(libro || {})
}

const modificaLibro = async (req, res) => {
    const { id } = req.params
    const datos = req.body
    const libro = await servicio.modificaLibro(id,datos) 
    res.json(libro)
}

const elminarLibro = async (req, res) => {
    const { id } = req.params
    const libro = await servicio.elminarLibro(id)
    res.json(libro)
}


export default {
    obtenerLibros,
    obtenerLibrosPorId,
    guardarLibro,
    modificaLibro,
    elminarLibro
}