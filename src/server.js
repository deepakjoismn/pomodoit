import express from "express";

import router from "../routes/taskRoutes.js";

const app = express();

app.use(express.json());

app.use("/tasks", router);

app.listen(3002, () => {
    console.log("Server running...");
});