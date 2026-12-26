import { Router } from "express";
import {
    getCategories,
    getCategoryById,
    saveCategory,
    updateCategory,
    deleteCategory,
} from "../services/categoryservice.js";

const router = Router();

router.get("/", async (req, res) => {
    const categories = await getCategories();
    res.send(categories);
});

router.get("/:id", async (req, res) => {
    const category = await getCategoryById(req.params.id);
    if (!category) return res.status(404).send({ error: "Category not found" });
    res.send(category);
});

router.post("/", async (req, res) => {
    const category = await saveCategory(req.body);
    res.status(201).send(category);
});

router.put("/:id", async (req, res) => {
    const category = await updateCategory(req.params.id, req.body);
    if (!category) return res.status(404).send({ error: "Category not found" });
    res.send(category);
});

router.delete("/:id", async (req, res) => {
    const count = await deleteCategory(req.params.id);
    if (!count) return res.status(404).send({ error: "Category not found" });
    res.status(204).send();
});

export default router;
