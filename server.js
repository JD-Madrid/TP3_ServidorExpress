import express, { json, Router } from "express"
import fs from "node:fs/promises"
import routerProductos from "./router/libros.js"

const app = express()

// MIDDLEWARE DE CONFIGURACION 
app.use(express.json())                         // Configuramos que lea los archivos JSON 
app.use(express.urlencoded({extended: true}))   // Configuramos que lea los archivos complejos (form html que viene en formato URLencoded)
app.use(express.static("public"))               // Configuramos que lea los archivos staticos

// -- ROUTER -- 
app.use("/api/libros", routerProductos)                  

// --Puesta en marcha el servidor en el puerto 8080 --
const PORT = 8080
const server = app.listen(PORT, () => {
    return console.log(`Servidor express escucchando en http://localhost:${PORT}`)
})

server.on("error", (error) => { console.log(error.message) })