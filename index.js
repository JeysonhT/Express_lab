import express from "express";
import mountRoutes from "./src/lib/routes.js";
import mountMiddlewares from "./src/lib/mountMiddlewares.js";

const port = 3000;

const app = express();

// middlewares

mountMiddlewares(app);

// Routes

mountRoutes(app);

app.get("/", async (req, res) => {
    res.send({ data: "El servidor funciona" });
});

app.listen(port, () => {
    console.log("El servidor arranco 🤑🤑...");
    console.log(`url: http://localhost:${port}`);
});
