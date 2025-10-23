import fs from "node:fs/promises"

const obtenerLibros = async (req, res) => {
    const libros = JSON.parse(await fs.readFile("libros.json", "utf-8"))
    res.json(libros)
}

const obtenerLibrosPorId = async (req, res) => {
    const { id } = req.params
    const libros = JSON.parse(await fs.readFile("libros.json", "utf-8"))
    const libro = libros.find(p => p.id == id)
    res.json(libro || {})
}

const guardarLibro = async (req, res) => {
    const libro = req.body
    const libros = JSON.parse(await fs.readFile("libros.json", "utf-8"))
    const index = libros.length - 1
    libro.id = String(parseInt(libros[index]?.id || 0) + 1)
    libros.push(libro)
    fs.writeFile("libros.json", JSON.stringify(libros, null, '\t'))
    res.json(libro)
}

const modificaLibro = async (req, res) => {
    const { id } = req.params
    const datos = req.body
    const libros = JSON.parse(await fs.readFile("libros.json", "utf-8"))

    const index = libros.findIndex(p => p.id == id)

    if (index != -1) {
        const libroAnterior = libros[index]
        const libroModificado = libros.splice(index, 1, { ...libroAnterior, ...datos })[0]
        await fs.writeFile("libros.json", JSON.stringify(libros, null, '\t'))
        res.status(200).json(libroModificado)
    } else {
        res.status(404).send({})
    }
}

const elminarLibro = async (req, res) => {
    const { id } = req.params
    const libros = JSON.parse(await fs.readFile("libros.json", "utf-8"))

    const index = libros.findIndex(p => p.id == id)
    const libroBorrado = libros.splice(index, 1)[0]
    await fs.writeFile("libros.json", JSON.stringify(libros, null, '\t'))
    res.status(200).json(libroBorrado)
}


export default {
    obtenerLibros,
    obtenerLibrosPorId,
    guardarLibro,
    modificaLibro,
    elminarLibro
}