import modeloFS from "../modelo/libroFS.js"

const obtenerLibros = async () => {
    const libros = await modeloFS.obtenerLibros()
    return libros
}

const obtenerLibrosPorId = async id => {
    const libro = await modeloFS.obtenerLibrosPorId(id)
    return libro 
}

const guardarLibro = async (libro) => {
    const libroGuardado = await modeloFS.guardarLibro(libro)
    return libroGuardado
}

const modificaLibro = async (id, datos) => {
    const libro = await modeloFS.modificaLibro(id,datos)
    return libro
}

const elminarLibro = async (id) => {
    const libroBorrado = await modeloFS.elminarLibro(id)
    return libroBorrado
}


export default {
    obtenerLibros,
    obtenerLibrosPorId,
    guardarLibro,
    modificaLibro,
    elminarLibro
}