import { Router } from "express";
import {
    getFines,
    getFineById,
    getFinesByLoan,
    saveFine,
    updateFine,
    deleteFine,
} from "../services/fineservice.js";

const router = Router();

router.get("/", async (req, res) => {
    if (req.query.loan_id) {
        const fines = await getFinesByLoan(req.query.loan_id);
        return res.send(fines);
    }
    const fines = await getFines();
    res.send(fines);
});

router.get("/:id", async (req, res) => {
    const fine = await getFineById(req.params.id);
    if (!fine) return res.status(404).send({ error: "Fine not found" });
    res.send(fine);
});

router.post("/", async (req, res) => {
    const fine = await saveFine(req.body);
    res.status(201).send(fine);
});

router.put("/:id", async (req, res) => {
    const fine = await updateFine(req.params.id, req.body);
    if (!fine) return res.status(404).send({ error: "Fine not found" });
    res.send(fine);
});

router.delete("/:id", async (req, res) => {
    const count = await deleteFine(req.params.id);
    if (!count) return res.status(404).send({ error: "Fine not found" });
    res.status(204).send();
});

export default router;
