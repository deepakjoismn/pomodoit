
import { Router } from "express"; 

import { getAllTasks, createNewTask } from "../controllers/taskController.js";

const router = Router();

router.get("/", getAllTasks);
router.post("/", createNewTask);

export default router;