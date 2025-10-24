import express from "express"
import controladorLibros from "../controlador/libros.js"

const router = express.Router()

router.get("/", controladorLibros.obtenerLibros)
router.get("/:id", controladorLibros.obtenerLibrosPorId)
router.post("/", controladorLibros.guardarLibro)
router.put("/:id", controladorLibros.modificaLibro)
router.delete("/:id", controladorLibros.elminarLibro)

export default router