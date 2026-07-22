import express from "express";
import { config } from "./config/env.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { notFoundHandler } from "./middleware/notFound.js";
import taskRouter from "./routes/taskRoutes.js";

const app = express();

app.use(express.json());
app.use("/tasks", taskRouter);
app.use(notFoundHandler);
app.use(errorHandler);

app.listen(config.port, () => {
    console.log(`Server running on port ${config.port}...`);
});
