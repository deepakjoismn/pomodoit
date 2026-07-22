import type { CreateTaskInput, Task, UpdateTaskInput } from "../models/task.js";
import * as taskRepository from "../repositories/taskRepository.js";
import {
    validateCompleted,
    validateDesc,
    validateId,
} from "../utils/validators.js";

export async function getTaskList(): Promise<Task[]> {
    return taskRepository.findAllTasks();
}

export async function addTask(input: CreateTaskInput): Promise<Task> {
    const desc = validateDesc(input.desc);
    const completed =
        input.completed !== undefined
            ? validateCompleted(input.completed)
            : false;

    return taskRepository.createTask({ desc, completed });
}

export async function updateTask(
    input: UpdateTaskInput,
): Promise<Task | undefined> {
    const id = validateId(input.id);
    const data: Pick<UpdateTaskInput, "desc" | "completed"> = {};

    if (input.desc !== undefined) {
        data.desc = validateDesc(input.desc);
    }

    if (input.completed !== undefined) {
        data.completed = validateCompleted(input.completed);
    }

    const updatedTask = await taskRepository.updateTaskRecord(id, data);
    return updatedTask ?? undefined;
}

export async function deleteTask(id: string): Promise<Task | undefined> {
    const taskId = validateId(id);
    const deletedTask = await taskRepository.deleteTaskRecord(taskId);
    return deletedTask ?? undefined;
}
