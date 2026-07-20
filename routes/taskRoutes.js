
import { Router } from "express"; 

import {    getAllTasks, 
            createNewTask,
            updateTask,
            deleteTask } from "../controllers/taskController.js";

const router = Router();

router.get("/", getAllTasks);
router.post("/", createNewTask);
router.put("/", updateTask);
router.delete("/", deleteTask)

export default router;