import { receiveMessageOnPort } from "node:worker_threads";
import {    getTaskList, 
            addNewTask,
            updateExistingTask,
            deleteExistingTask 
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

export function deleteTask (request, response) {
    try {
        const taskId = request.body.id;
        const deletedTask = deleteExistingTask(taskId);
        if(deletedTask.length > 0) {
            response.status(200).json(deletedTask);
        }
        else {
            response.status(404);
        }
    }
    catch (error) {
        return response.status(400).json({
            errorMessage: error.message
        });
    }
}
