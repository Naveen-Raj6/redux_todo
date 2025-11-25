import { db } from "../config/db.js";

/* ===============================
   GET ALL TODOS
================================== */
export const getTodos = (req, res) => {
    db.query("SELECT * FROM todos", (err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json(results);
    });
};

/* ===============================
   GET TODO BY ID
================================== */
export const getTodoById = (req, res) => {
    const { id } = req.params;

    db.query("SELECT * FROM todos WHERE id = ?", [id], (err, result) => {
        if (err) return res.status(500).json({ error: err });

        if (result.length === 0) {
            return res.status(404).json({ message: "Todo not found" });
        }

        res.json(result[0]);
    });
};

/* ===============================
   CREATE TODO
================================== */
export const createTodo = (req, res) => {
    const { title, status } = req.body;

    const todoStatus = status || "not_yet";

    db.query(
        "INSERT INTO todos (title, status) VALUES (?, ?)",
        [title, todoStatus],
        (err, result) => {
            if (err) return res.status(500).json({ error: err });

            res.json({
                id: result.insertId,
                title,
                status: todoStatus,
            });
        }
    );
};

/* ===============================
   UPDATE TODO (title + status)
================================== */
export const updateTodo = (req, res) => {
    const { id } = req.params;
    const { title, status } = req.body;

    // Check if todo exists
    db.query("SELECT * FROM todos WHERE id = ?", [id], (err, result) => {
        if (err) return res.status(500).json({ error: err });

        if (result.length === 0) {
            return res.status(404).json({ message: "Todo not found" });
        }

        // Update todo
        db.query(
            "UPDATE todos SET title = ?, status = ? WHERE id = ?",
            [title, status, id],
            (err) => {
                if (err) return res.status(500).json({ error: err });

                db.query("SELECT * FROM todos WHERE id = ?", [id], (err, updated) => {
                    if (err) return res.status(500).json({ error: err });
                    res.json(updated[0]);
                });
            }
        );
    });
};

/* ===============================
   DELETE TODO
================================== */
export const deleteTodo = (req, res) => {
    const { id } = req.params;

    // Check if exists
    db.query("SELECT * FROM todos WHERE id = ?", [id], (err, result) => {
        if (err) return res.status(500).json({ error: err });

        if (result.length === 0) {
            return res.status(404).json({ message: "Todo not found" });
        }

        // Delete
        db.query("DELETE FROM todos WHERE id = ?", [id], (err) => {
            if (err) return res.status(500).json({ error: err });
            res.json({ message: "Todo deleted successfully", id: Number(id) });
        });
    });
};
