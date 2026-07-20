import { receiveMessageOnPort } from "node:worker_threads";
import {    getTaskList, 
            addNewTask,
            updateExistingTask,
            deleteTask 
        } from "../services/taskService.ts";

export function getAllTasks(request, response) {
    const tasks = getTaskList();
    response.json(tasks);
}

export function createNewTask(request, response) {
    try {
        const newTask = addNewTask(request.body);
        response.status(201).json(newTask);
    }
    catch(error) {
        return response.status(400).json({
            errorMessage: error.message
        });
    };

}

export function updateTask (request, response) {
    try {
        const task = request.body;
        const updatedTask = updateExistingTask(task);
        response.status(201).json(updatedTask);
    }
    catch(error) {
        return response.status(400).json({
            errorMessage: error.message
        });
    };
}
