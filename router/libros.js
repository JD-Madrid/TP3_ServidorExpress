import express from "express"
import fs from "node:fs/promises"
import controladorLibros from "../controlador/libros.js"
const router = express.Router()

//-->GET 
router.get("/", controladorLibros.obtenerLibros)

//-->GET POR ID
router.get("/:id", controladorLibros.obtenerLibrosPorId)

//-->POST
router.post("/", controladorLibros.guardarLibro)

//-->PUT
router.put("/:id", controladorLibros.modificaLibro)

//-->DELETE
router.delete("/:id", controladorLibros.elminarLibro)

export default router