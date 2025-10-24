import fs from "node:fs/promises"

const obtenerLibros = async () => {
    const libros = JSON.parse(await fs.readFile("libros.json", "utf-8"))
    return libros
}

const obtenerLibrosPorId = async id => {
    const libros = JSON.parse(await fs.readFile("libros.json", "utf-8"))
    const libro = libros.find(p => p.id == id)
    return libro 
}

const guardarLibro = async (libro) => {
    const libros = JSON.parse(await fs.readFile("libros.json", "utf-8"))
    const index = libros.length - 1
    libro.id = String(parseInt(libros[index]?.id || 0) + 1)
    libros.push(libro)
    await fs.writeFile("libros.json", JSON.stringify(libros, null, '\t'))
    return libro
}

const modificaLibro = async (id, datos) => {
    const libros = JSON.parse(await fs.readFile("libros.json", "utf-8"))

    const index = libros.findIndex(p => p.id == id)

    if (index != -1) {
        const libroAnterior = libros[index]
        const libroModificado = libros.splice(index, 1, { ...libroAnterior, ...datos })[0]
        await fs.writeFile("libros.json", JSON.stringify(libros, null, '\t'))
        return libroModificado
    } else {
        return {}
    }
}

const elminarLibro = async (id) => {
    const libros = JSON.parse(await fs.readFile("libros.json", "utf-8"))

    const index = libros.findIndex(p => p.id == id)
    const libroBorrado = libros.splice(index, 1)[0]
    await fs.writeFile("libros.json", JSON.stringify(libros, null, '\t'))
    return libroBorrado
}


export default {
    obtenerLibros,
    obtenerLibrosPorId,
    guardarLibro,
    modificaLibro,
    elminarLibro
}