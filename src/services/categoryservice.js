import { query } from "../lib/postgres.js";

export async function getCategories() {
    const { rows } = await query(
        "SELECT * FROM categories ORDER BY created_at DESC",
    );
    return rows;
}

export async function getCategoryById(id) {
    const { rows } = await query("SELECT * FROM categories WHERE id = $1", [
        id,
    ]);
    return rows[0] ?? null;
}

export async function saveCategory(data) {
    const { name, description } = data;
    const { rows } = await query(
        "INSERT INTO categories (name, description) VALUES ($1, $2) RETURNING *",
        [name, description ?? null],
    );
    return rows[0] ?? null;
}

export async function updateCategory(id, data) {
    const { name, description } = data;
    const { rows } = await query(
        `UPDATE categories
         SET name = COALESCE($2, name),
             description = COALESCE($3, description)
         WHERE id = $1
         RETURNING *`,
        [id, name ?? null, description ?? null],
    );
    return rows[0] ?? null;
}

export async function deleteCategory(id) {
    const { rowCount } = await query("DELETE FROM categories WHERE id = $1", [
        id,
    ]);
    return rowCount;
}
