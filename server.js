import express, { json } from "express"
import fs from "node:fs/promises"

const app = express()


// MIDDLEWARE DE CONFIGURACION 
app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(express.static("public"))

//---------------------------------------
//------GET - POST - PUT - DELETE--------

//-->GET 
app.get("/api/libros", async (req, res) => {
    const libros = JSON.parse(await fs.readFile("libros.json", "utf-8"))
    res.json(libros)
})

//-->GET POR ID
app.get("/api/libros/:id", async (req, res) => {
    const { id } = req.params
    const libros = JSON.parse(await fs.readFile("libros.json", "utf-8"))
    const libro = libros.find(p => p.id == id)
    res.json(libro || {})
})

//-->POST
app.post("/api/libros/", async (req, res) => {
    const libro = req.body
    const libros = JSON.parse(await fs.readFile("libros.json", "utf-8"))
    const index = libros.length - 1
    libro.id = String(parseInt(libros[index]?.id || 0) + 1)
    libros.push(libro)
    fs.writeFile("libros.json", JSON.stringify(libros, null, '\t'))
    res.json(libro)
})

//-->PUT
app.put("/api/libros/:id", async (req, res) => {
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
app.delete("/api/libros/:id", async (req, res) => {
    const { id } = req.params
    const libros = JSON.parse(await fs.readFile("libros.json", "utf-8"))

    const index = libros.findIndex(p => p.id == id)
    const libroBorrado = libros.splice(index, 1)[0]
    await fs.writeFile("libros.json", JSON.stringify(libros, null, '\t'))
    res.status(200).json(libroBorrado)
})


const PORT = 8080
const server = app.listen(PORT, () => {
    return console.log(`Servidor express escucchando en http://localhost:${PORT}`)
})

server.on("error", (error) => { console.log(error.message) })