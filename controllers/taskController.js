import {
    getTaskList,
    addTask,
    updateTask as updateTaskService,
    deleteTask as deleteTaskService,
} from "../services/taskService.ts";

function sendError(response, status, code, message) {
    return response.status(status).json({
        error: { code, message },
    });
}

export function getAllTasks(_request, response) {
    const tasks = getTaskList();
    return response.json(tasks);
}

export function createNewTask(request, response) {
    try {
        const newTask = addTask(request.body);
        return response.status(201).json(newTask);
    } catch (error) {
        return sendError(response, 400, "VALIDATION_ERROR", error.message);
    }
}

export function updateTask(request, response) {
    try {
        const updatedTask = updateTaskService({
            id: request.params.id,
            ...request.body,
        });

        if (updatedTask === undefined) {
            return sendError(response, 404, "NOT_FOUND", "Task not found.");
        }

        return response.status(200).json(updatedTask);
    } catch (error) {
        return sendError(response, 400, "VALIDATION_ERROR", error.message);
    }
}

export function deleteTask(request, response) {
    try {
        const deletedTask = deleteTaskService(request.params.id);

        if (deletedTask === undefined) {
            return sendError(response, 404, "NOT_FOUND", "Task not found.");
        }

        return response.status(200).json(deletedTask);
    } catch (error) {
        return sendError(response, 400, "VALIDATION_ERROR", error.message);
    }
}
