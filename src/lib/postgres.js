import "dotenv/config";
import { Pool } from "pg";

const pool = new Pool({
    user: process.env.POSTGRES_USER ?? "",
    password: process.env.POSTGRES_PASSWORD ?? "",
    host: "localhost",
    port: process.env.POSTGRES_PORT ?? "",
    database: process.env.POSTGRES_DB ?? "",
});

export const query = (text, params) => pool.query(text, params);
