import { Router } from "express";
import {
    getClients,
    getClientById,
    saveClient,
    updateClient,
    deleteClient,
} from "../services/clientservice.js";

const router = Router();

router.get("/", async (req, res) => {
    const clients = await getClients();
    res.send(clients);
});

router.get("/:id", async (req, res) => {
    const client = await getClientById(req.params.id);
    if (!client) return res.status(404).send({ error: "Client not found" });
    res.send(client);
});

router.post("/", async (req, res) => {
    const client = await saveClient(req.body);
    res.status(201).send(client);
});

router.put("/:id", async (req, res) => {
    const client = await updateClient(req.params.id, req.body);
    if (!client) return res.status(404).send({ error: "Client not found" });
    res.send(client);
});

router.delete("/:id", async (req, res) => {
    const count = await deleteClient(req.params.id);
    if (!count) return res.status(404).send({ error: "Client not found" });
    res.status(204).send();
});

export default router;
