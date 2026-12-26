import { Router } from "express";
import {
    getBooks,
    getBookById,
    saveBook,
    updateBook,
    deleteBook,
    getBookAuthors,
    addBookAuthor,
    removeBookAuthor,
    getBookCategories,
    addBookCategory,
    removeBookCategory,
} from "../services/bookservice.js";

const router = Router();

router.get("/", async (req, res) => {
    const books = await getBooks();
    res.send(books);
});

router.get("/:id", async (req, res) => {
    const book = await getBookById(req.params.id);
    if (!book) return res.status(404).send({ error: "Book not found" });
    res.send(book);
});

router.post("/", async (req, res) => {
    const book = await saveBook(req.body);
    res.status(201).send(book);
});

router.put("/:id", async (req, res) => {
    const book = await updateBook(req.params.id, req.body);
    if (!book) return res.status(404).send({ error: "Book not found" });
    res.send(book);
});

router.delete("/:id", async (req, res) => {
    const count = await deleteBook(req.params.id);
    if (!count) return res.status(404).send({ error: "Book not found" });
    res.status(204).send();
});

router.get("/:id/authors", async (req, res) => {
    const authors = await getBookAuthors(req.params.id);
    res.send(authors);
});

router.post("/:id/authors/:authorId", async (req, res) => {
    await addBookAuthor(req.params.id, req.params.authorId);
    res.status(204).send();
});

router.delete("/:id/authors/:authorId", async (req, res) => {
    const count = await removeBookAuthor(req.params.id, req.params.authorId);
    if (!count) return res.status(404).send({ error: "Relation not found" });
    res.status(204).send();
});

router.get("/:id/categories", async (req, res) => {
    const categories = await getBookCategories(req.params.id);
    res.send(categories);
});

router.post("/:id/categories/:categoryId", async (req, res) => {
    await addBookCategory(req.params.id, req.params.categoryId);
    res.status(204).send();
});

router.delete("/:id/categories/:categoryId", async (req, res) => {
    const count = await removeBookCategory(req.params.id, req.params.categoryId);
    if (!count) return res.status(404).send({ error: "Relation not found" });
    res.status(204).send();
});

export default router;
