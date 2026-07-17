import { receiveMessageOnPort } from "node:worker_threads";
import { getTaskList, addNewTask } from "../services/taskService.js";

export function getAllTasks(request, response) {
    const tasks = getTaskList();
    
    response.json(tasks);
}

export function createNewTask(request, response) {
    try {
        const newTask = request.body.desc;
        console.log("New task: ", newTask);
        addNewTask(newTask);
        response.status(201).json(newTask);
    }
    catch(error) {
        return response.status(400).json({
            errorMessage: error.message
        });
    };

}
