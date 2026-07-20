import express from "express";

import taskRouter from "../routes/taskRoutes.js";

const app = express();

app.use(express.json());

app.use("/tasks", taskRouter);

app.listen(3002, () => {
    console.log("Server running...");
});