import { query } from "../lib/postgres.js";

export async function getLoans() {
    const { rows } = await query(
        "SELECT * FROM loans ORDER BY created_at DESC",
    );
    return rows;
}

export async function getLoanById(id) {
    const { rows } = await query("SELECT * FROM loans WHERE id = $1", [id]);
    return rows[0] ?? null;
}

export async function getLoansByClient(clientId) {
    const { rows } = await query("SELECT * FROM loans WHERE client_id = $1", [
        clientId,
    ]);
    return rows;
}

export async function getLoansByBook(bookId) {
    const { rows } = await query("SELECT * FROM loans WHERE book_id = $1", [
        bookId,
    ]);
    return rows;
}

export async function saveLoan(data) {
    const {
        client_id,
        book_id,
        loan_date,
        due_date,
        return_date,
        status,
        notes,
    } = data;
    const { rows } = await query(
        `INSERT INTO loans (client_id, book_id, loan_date, due_date, return_date, status, notes)
         VALUES ($1, $2, COALESCE($3, NOW()), $4, $5, $6, $7) RETURNING *`,
        [
            client_id,
            book_id,
            loan_date ?? null,
            due_date,
            return_date ?? null,
            status ?? "active",
            notes ?? null,
        ],
    );
    return rows[0] ?? null;
}

export async function updateLoan(id, data) {
    const {
        client_id,
        book_id,
        loan_date,
        due_date,
        return_date,
        status,
        notes,
    } = data;
    const { rows } = await query(
        `UPDATE loans
         SET client_id = COALESCE($2, client_id),
             book_id = COALESCE($3, book_id),
             loan_date = COALESCE($4, loan_date),
             due_date = COALESCE($5, due_date),
             return_date = COALESCE($6, return_date),
             status = COALESCE($7, status),
             notes = COALESCE($8, notes),
             updated_at = NOW()
         WHERE id = $1
         RETURNING *`,
        [
            id,
            client_id ?? null,
            book_id ?? null,
            loan_date ?? null,
            due_date ?? null,
            return_date ?? null,
            status ?? null,
            notes ?? null,
        ],
    );
    return rows[0] ?? null;
}

export async function deleteLoan(id) {
    const { rowCount } = await query("DELETE FROM loans WHERE id = $1", [id]);
    return rowCount;
}
