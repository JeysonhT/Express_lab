import { Router } from "express";
import {
    getAuthors,
    getAuthorById,
    saveAuthor,
    updateAuthor,
    deleteAuthor,
} from "../services/authorservice.js";

const router = Router();

router.get("/", async (req, res) => {
    const authors = await getAuthors();
    res.send(authors);
});

router.get("/:id", async (req, res) => {
    const author = await getAuthorById(req.params.id);
    if (!author) return res.status(404).send({ error: "Author not found" });
    res.send(author);
});

router.post("/", async (req, res) => {
    const author = await saveAuthor(req.body);
    res.status(201).send(author);
});

router.put("/:id", async (req, res) => {
    const author = await updateAuthor(req.params.id, req.body);
    if (!author) return res.status(404).send({ error: "Author not found" });
    res.send(author);
});

router.delete("/:id", async (req, res) => {
    const count = await deleteAuthor(req.params.id);
    if (!count) return res.status(404).send({ error: "Author not found" });
    res.status(204).send();
});

export default router;
