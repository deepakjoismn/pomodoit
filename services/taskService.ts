
import tasks from "../data/tasks.js";
import type { CreateTaskInput, Task, UpdateTaskInput } from "../models/task.ts";
import { v4 as uuid } from "uuid";

function validateDesc(desc: unknown): string {
    if (typeof desc !== "string" || desc.trim() === "") {
        throw new Error("Task description is required and must be a non-empty string.");
    }
    return desc.trim();
}

function validateId(id: unknown): string {
    if (typeof id !== "string" || id.trim() === "") {
        throw new Error("Task id is required and must be a non-empty string.");
    }
    return id.trim();
}

export function getTaskList(): Task[] {
    return tasks.map((task) => ({ ...task }));
}

export function addTask(input: CreateTaskInput): Task {
    const newTask: Task = {
        id: uuid(),
        desc: validateDesc(input.desc),
        completed: input.completed ?? false,
    };
    tasks.push(newTask);
    return newTask;
}

export function updateTask(input: UpdateTaskInput): Task | undefined {
    const id = validateId(input.id);
    const task = tasks.find((t) => t.id === id);

    if (!task) {
        return undefined;
    }

    if (input.desc !== undefined) {
        task.desc = validateDesc(input.desc);
    }

    if (input.completed !== undefined) {
        task.completed = input.completed;
    }

    return { ...task };
}

export function deleteTask(id: string): Task | undefined {
    const taskId = validateId(id);
    const index = tasks.findIndex((task) => task.id === taskId);

    if (index === -1) {
        return undefined;
    }

    const [deletedTask] = tasks.splice(index, 1);
    return deletedTask;
}
