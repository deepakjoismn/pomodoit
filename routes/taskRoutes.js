
import { Router } from "express"; 

import {    getAllTasks, 
            createNewTask,
            updateTask } from "../controllers/taskController.js";

const router = Router();

router.get("/", getAllTasks);
router.post("/", createNewTask);
router.put("/", updateTask)

export default router;