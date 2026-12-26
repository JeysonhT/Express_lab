import timelog from "../middlewares/timelog.js";
import { json } from "express";

export default function mountMiddlewares(app) {
    app.use(json());
    app.use(timelog);
}
