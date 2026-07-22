import type { Request, Response } from "express";
import * as taskService from "../services/taskService.js";
import type { IdRequest } from "../types/express.js";
import { sendError } from "../utils/httpErrors.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

export const getAllTasks = asyncHandler(
    async (_request: Request, response: Response) => {
        const tasks = await taskService.getTaskList();
        return response.json(tasks);
    },
);

export const createNewTask = asyncHandler(
    async (request: Request, response: Response) => {
        const newTask = await taskService.addTask(request.body);
        return response.status(201).json(newTask);
    },
);

export const updateTask = asyncHandler<IdRequest>(
    async (request, response) => {
        const updatedTask = await taskService.updateTask({
            ...request.body,
            id: request.params.id,
        });

        if (updatedTask === undefined) {
            return sendError(response, 404, "NOT_FOUND", "Task not found.");
        }

        return response.status(200).json(updatedTask);
    },
);

export const deleteTask = asyncHandler<IdRequest>(
    async (request, response) => {
        const deletedTask = await taskService.deleteTask(request.params.id);

        if (deletedTask === undefined) {
            return sendError(response, 404, "NOT_FOUND", "Task not found.");
        }

        return response.status(200).json(deletedTask);
    },
);
