import express from "express"

const app = express()







const PORT = 8080
const server = app.listen(PORT,() => {
    return console.log(`Servidor express escucchando en http://localhost:${PORT}`)
})

server.on("error", (error) => {console.log(error.message)})