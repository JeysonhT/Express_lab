import { query } from "../lib/postgres.js";

export async function getFines() {
    const { rows } = await query(
        "SELECT * FROM fines ORDER BY created_at DESC",
    );
    return rows;
}

export async function getFineById(id) {
    const { rows } = await query("SELECT * FROM fines WHERE id = $1", [id]);
    return rows[0] ?? null;
}

export async function getFinesByLoan(loanId) {
    const { rows } = await query("SELECT * FROM fines WHERE loan_id = $1", [
        loanId,
    ]);
    return rows;
}

export async function saveFine(data) {
    const { loan_id, amount, reason, paid, paid_at } = data;
    const { rows } = await query(
        `INSERT INTO fines (loan_id, amount, reason, paid, paid_at)
         VALUES ($1, $2, $3, $4, $5) RETURNING *`,
        [loan_id, amount, reason, paid ?? false, paid_at ?? null],
    );
    return rows[0] ?? null;
}

export async function updateFine(id, data) {
    const { amount, reason, paid, paid_at } = data;
    const { rows } = await query(
        `UPDATE fines
         SET amount = COALESCE($2, amount),
             reason = COALESCE($3, reason),
             paid = COALESCE($4, paid),
             paid_at = COALESCE($5, paid_at)
         WHERE id = $1
         RETURNING *`,
        [id, amount ?? null, reason ?? null, paid ?? null, paid_at ?? null],
    );
    return rows[0] ?? null;
}

export async function deleteFine(id) {
    const { rowCount } = await query("DELETE FROM fines WHERE id = $1", [id]);
    return rowCount;
}
