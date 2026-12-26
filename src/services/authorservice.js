import { query } from "../lib/postgres.js";

export async function getAuthors() {
    const { rows } = await query(
        "SELECT * FROM authors ORDER BY created_at DESC",
    );
    return rows;
}

export async function getAuthorById(id) {
    const { rows } = await query("SELECT * FROM authors WHERE id = $1", [id]);
    return rows[0] ?? null;
}

export async function saveAuthor(data) {
    const { name, biography, nationality, birth_date } = data;
    const { rows } = await query(
        "INSERT INTO authors (name, biography, nationality, birth_date) VALUES ($1, $2, $3, $4) RETURNING *",
        [name, biography ?? null, nationality ?? null, birth_date ?? null],
    );
    return rows[0] ?? null;
}

export async function updateAuthor(id, data) {
    const { name, biography, nationality, birth_date } = data;
    const { rows } = await query(
        `UPDATE authors
         SET name = COALESCE($2, name),
             biography = COALESCE($3, biography),
             nationality = COALESCE($4, nationality),
             birth_date = COALESCE($5, birth_date),
             updated_at = NOW()
         WHERE id = $1
         RETURNING *`,
        [
            id,
            name ?? null,
            biography ?? null,
            nationality ?? null,
            birth_date ?? null,
        ],
    );
    return rows[0] ?? null;
}

export async function deleteAuthor(id) {
    const { rowCount } = await query("DELETE FROM authors WHERE id = $1", [id]);
    return rowCount;
}
