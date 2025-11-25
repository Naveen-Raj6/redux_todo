import express from "express";
import cors from "cors";
import todoRoutes from "./routes/todo.routes.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/todos", todoRoutes);

app.listen(5000, () =>
    console.log("Server running on http://localhost:5000")
);
