import { Router } from "express";
import {
    getLoans,
    getLoanById,
    getLoansByClient,
    getLoansByBook,
    saveLoan,
    updateLoan,
    deleteLoan,
} from "../services/loanservice.js";

const router = Router();

router.get("/", async (req, res) => {
    if (req.query.client_id) {
        const loans = await getLoansByClient(req.query.client_id);
        return res.send(loans);
    }
    if (req.query.book_id) {
        const loans = await getLoansByBook(req.query.book_id);
        return res.send(loans);
    }
    const loans = await getLoans();
    res.send(loans);
});

router.get("/:id", async (req, res) => {
    const loan = await getLoanById(req.params.id);
    if (!loan) return res.status(404).send({ error: "Loan not found" });
    res.send(loan);
});

router.post("/", async (req, res) => {
    const loan = await saveLoan(req.body);
    res.status(201).send(loan);
});

router.put("/:id", async (req, res) => {
    const loan = await updateLoan(req.params.id, req.body);
    if (!loan) return res.status(404).send({ error: "Loan not found" });
    res.send(loan);
});

router.delete("/:id", async (req, res) => {
    const count = await deleteLoan(req.params.id);
    if (!count) return res.status(404).send({ error: "Loan not found" });
    res.status(204).send();
});

export default router;
