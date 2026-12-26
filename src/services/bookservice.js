import { query } from "../lib/postgres.js";

export async function getBooks() {
    const { rows } = await query(
        "SELECT * FROM books ORDER BY created_at DESC",
    );
    return rows;
}

export async function getBookById(id) {
    const { rows } = await query("SELECT * FROM books WHERE id = $1", [id]);
    return rows[0] ?? null;
}

export async function saveBook(data) {
    const {
        name,
        description,
        isbn,
        publication_year,
        publisher,
        total_copies,
        available_copies,
    } = data;

    const { rows } = await query(
        "INSERT INTO books (name, description, isbn, publication_year, publisher, total_copies, available_copies) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *",
        [
            name,
            description,
            isbn,
            publication_year ?? null,
            publisher ?? null,
            total_copies ?? 1,
            available_copies ?? 1,
        ],
    );

    if (rows.length === 0) {
        return null;
    }

    return rows[0];
}

export async function updateBook(id, data) {
    const {
        name,
        description,
        isbn,
        publication_year,
        publisher,
        total_copies,
        available_copies,
    } = data;

    const { rows } = await query(
        `UPDATE books
         SET name = COALESCE($2, name),
             description = COALESCE($3, description),
             isbn = COALESCE($4, isbn),
             publication_year = COALESCE($5, publication_year),
             publisher = COALESCE($6, publisher),
             total_copies = COALESCE($7, total_copies),
             available_copies = COALESCE($8, available_copies),
             updated_at = NOW()
         WHERE id = $1
         RETURNING *`,
        [
            id,
            name ?? null,
            description ?? null,
            isbn ?? null,
            publication_year ?? null,
            publisher ?? null,
            total_copies ?? null,
            available_copies ?? null,
        ],
    );
    return rows[0] ?? null;
}

export async function deleteBook(id) {
    const { rowCount } = await query("DELETE FROM books WHERE id = $1", [id]);
    return rowCount;
}

export async function getBookAuthors(bookId) {
    const { rows } = await query(
        `SELECT a.* FROM authors a
         JOIN book_authors ba ON ba.author_id = a.id
         WHERE ba.book_id = $1`,
        [bookId],
    );
    return rows;
}

export async function addBookAuthor(bookId, authorId) {
    const { rowCount } = await query(
        "INSERT INTO book_authors (book_id, author_id) VALUES ($1, $2) ON CONFLICT DO NOTHING",
        [bookId, authorId],
    );
    return rowCount;
}

export async function removeBookAuthor(bookId, authorId) {
    const { rowCount } = await query(
        "DELETE FROM book_authors WHERE book_id = $1 AND author_id = $2",
        [bookId, authorId],
    );
    return rowCount;
}

export async function getBookCategories(bookId) {
    const { rows } = await query(
        `SELECT c.* FROM categories c
         JOIN book_categories bc ON bc.category_id = c.id
         WHERE bc.book_id = $1`,
        [bookId],
    );
    return rows;
}

export async function addBookCategory(bookId, categoryId) {
    const { rowCount } = await query(
        "INSERT INTO book_categories (book_id, category_id) VALUES ($1, $2) ON CONFLICT DO NOTHING",
        [bookId, categoryId],
    );
    return rowCount;
}

export async function removeBookCategory(bookId, categoryId) {
    const { rowCount } = await query(
        "DELETE FROM book_categories WHERE book_id = $1 AND category_id = $2",
        [bookId, categoryId],
    );
    return rowCount;
}
