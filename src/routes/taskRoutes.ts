import { Router } from "express";
import {
    createNewTask,
    deleteTask,
    getAllTasks,
    updateTask,
} from "../controllers/taskController.js";

const router = Router();

router.get("/", getAllTasks);
router.post("/", createNewTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

export default router;
