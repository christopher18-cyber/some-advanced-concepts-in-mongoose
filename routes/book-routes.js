import express from "express"
import { createAuthor, createBook, getBookWithAuthor } from "../controllers/book-controller.js"
const router = express.Router()

router.post("/book", createBook)
router.post("/author", createAuthor)
router.get("/book/:id", getBookWithAuthor)

export default router