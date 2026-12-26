import { query } from "../lib/postgres.js";

export async function getClients() {
    const { rows } = await query(
        "SELECT * FROM clients ORDER BY created_at DESC",
    );
    return rows;
}

export async function getClientById(id) {
    const { rows } = await query("SELECT * FROM clients WHERE id = $1", [id]);
    return rows[0] ?? null;
}

export async function saveClient(data) {
    const { name, email, phone, address, document_number, status } = data;
    const { rows } = await query(
        `INSERT INTO clients (name, email, phone, address, document_number, status)
         VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
        [
            name,
            email,
            phone ?? null,
            address ?? null,
            document_number ?? null,
            status ?? "active",
        ],
    );
    return rows[0] ?? null;
}

export async function updateClient(id, data) {
    const { name, email, phone, address, document_number, status } = data;
    const { rows } = await query(
        `UPDATE clients
         SET name = COALESCE($2, name),
             email = COALESCE($3, email),
             phone = COALESCE($4, phone),
             address = COALESCE($5, address),
             document_number = COALESCE($6, document_number),
             status = COALESCE($7, status),
             updated_at = NOW()
         WHERE id = $1
         RETURNING *`,
        [
            id,
            name ?? null,
            email ?? null,
            phone ?? null,
            address ?? null,
            document_number ?? null,
            status ?? null,
        ],
    );
    return rows[0] ?? null;
}

export async function deleteClient(id) {
    const { rowCount } = await query("DELETE FROM clients WHERE id = $1", [id]);
    return rowCount;
}
