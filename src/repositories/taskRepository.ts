import prisma from "../lib/prisma.js";
import type { CreateTaskInput, Task, UpdateTaskInput } from "../models/task.js";

export async function findAllTasks(): Promise<Task[]> {
    return prisma.task.findMany();
}

export async function findTaskById(id: string): Promise<Task | null> {
    return prisma.task.findUnique({ where: { id } });
}

export async function createTask(input: CreateTaskInput): Promise<Task> {
    return prisma.task.create({
        data: {
            desc: input.desc,
            completed: input.completed ?? false,
        },
    });
}

export async function updateTaskRecord(
    id: string,
    data: Pick<UpdateTaskInput, "desc" | "completed">,
): Promise<Task | null> {
    try {
        return await prisma.task.update({
            where: { id },
            data,
        });
    } catch {
        return null;
    }
}

export async function deleteTaskRecord(id: string): Promise<Task | null> {
    try {
        return await prisma.task.delete({ where: { id } });
    } catch {
        return null;
    }
}
