import Author from "../models/Author.js";
import Book from "../models/Book.js";

export async function createAuthor(req, res) {
    try {
        const author = new Author(req.body)
        await author.save()

        res.status(201).json({
            message: `Author created.`,
            success: true,
            data: author
        })
    }
    catch (err) {
        console.log(err)
        res.status(500).json({
            success: false,
            message: `Some error occured.`
        })
    }
}

export async function createBook(req, res) {
    try {
        const book = new Book(req.body)
        await book.save()

        res.status(201).json({
            message: `Book created.`,
            success: true,
            data: book
        })
    }
    catch (err) {
        console.log(err)
        res.status(500).json({
            success: false,
            message: `Some error occured.`
        })
    }
}

export async function getBookWithAuthor(req, res) {
    try {
        const book = await Book.findById(req.params.id).populate("author")
        if (!book) {
            return res.status(404).json({
                message: `Book not found.`,
                success: false
            })
        } else {
            res.status(200).json({
                message: ``,
                success: true,
                data: book
            })
        }
    }
    catch (err) {
        console.log(err)
        res.status(500).json({
            success: false,
            message: `Some error occured.`
        })
    }
}