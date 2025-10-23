import express from "express"
import fs from "node:fs/promises"

const router = express.Router()

//-->GET 
router.get("/", async (req, res) => {
    const libros = JSON.parse(await fs.readFile("libros.json", "utf-8"))
    res.json(libros)
})

//-->GET POR ID
router.get("/:id", async (req, res) => {
    const { id } = req.params
    const libros = JSON.parse(await fs.readFile("libros.json", "utf-8"))
    const libro = libros.find(p => p.id == id)
    res.json(libro || {})
})

//-->POST
router.post("/", async (req, res) => {
    const libro = req.body
    const libros = JSON.parse(await fs.readFile("libros.json", "utf-8"))
    const index = libros.length - 1
    libro.id = String(parseInt(libros[index]?.id || 0) + 1)
    libros.push(libro)
    fs.writeFile("libros.json", JSON.stringify(libros, null, '\t'))
    res.json(libro)
})

//-->PUT
router.put("/:id", async (req, res) => {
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
})

//-->DELETE
router.delete("/:id", async (req, res) => {
    const { id } = req.params
    const libros = JSON.parse(await fs.readFile("libros.json", "utf-8"))

    const index = libros.findIndex(p => p.id == id)
    const libroBorrado = libros.splice(index, 1)[0]
    await fs.writeFile("libros.json", JSON.stringify(libros, null, '\t'))
    res.status(200).json(libroBorrado)
})


export default router