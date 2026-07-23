import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Task } from "../../src/models/task.js";

vi.mock("../../src/repositories/taskRepository.js", () => ({
    findAllTasks: vi.fn(),
    createTask: vi.fn(),
    updateTaskRecord: vi.fn(),
    deleteTaskRecord: vi.fn(),
}));

import * as taskRepository from "../../src/repositories/taskRepository.js";
import * as taskService from "../../src/services/taskService.js";

const sampleTask: Task = {
    id: "task-1",
    desc: "Sample task",
    completed: false,
};

beforeEach(() => {
    vi.clearAllMocks();
});

describe("getTaskList", () => {
    it("delegates to findAllTasks and returns the result", async () => {
        vi.mocked(taskRepository.findAllTasks).mockResolvedValue([sampleTask]);

        const tasks = await taskService.getTaskList();

        expect(taskRepository.findAllTasks).toHaveBeenCalledOnce();
        expect(tasks).toEqual([sampleTask]);
    });
});

describe("addTask", () => {
    it("trims desc, defaults completed to false, and calls createTask", async () => {
        const createdTask = { ...sampleTask, desc: "New task" };
        vi.mocked(taskRepository.createTask).mockResolvedValue(createdTask);

        const result = await taskService.addTask({ desc: "  New task  " });

        expect(taskRepository.createTask).toHaveBeenCalledWith({
            desc: "New task",
            completed: false,
        });
        expect(result).toEqual(createdTask);
    });

    it("passes completed when provided", async () => {
        const createdTask = { ...sampleTask, completed: true };
        vi.mocked(taskRepository.createTask).mockResolvedValue(createdTask);

        await taskService.addTask({ desc: "Done task", completed: true });

        expect(taskRepository.createTask).toHaveBeenCalledWith({
            desc: "Done task",
            completed: true,
        });
    });

    it("throws when desc is empty", async () => {
        await expect(taskService.addTask({ desc: "" })).rejects.toThrow(
            "Task description is required and must be a non-empty string.",
        );
        expect(taskRepository.createTask).not.toHaveBeenCalled();
    });

    it("throws when completed is not a boolean", async () => {
        await expect(
            taskService.addTask({ desc: "Task", completed: "false" as never }),
        ).rejects.toThrow("Task completed status must be a boolean.");
        expect(taskRepository.createTask).not.toHaveBeenCalled();
    });
});

describe("updateTask", () => {
    it("passes partial updates to updateTaskRecord", async () => {
        const updatedTask = { ...sampleTask, desc: "Updated task" };
        vi.mocked(taskRepository.updateTaskRecord).mockResolvedValue(
            updatedTask,
        );

        const result = await taskService.updateTask({
            id: "task-1",
            desc: "  Updated  ",
        });

        expect(taskRepository.updateTaskRecord).toHaveBeenCalledWith("task-1", {
            desc: "Updated",
        });
        expect(result).toEqual(updatedTask);
    });

    it("sets completed to false correctly", async () => {
        const updatedTask = { ...sampleTask, completed: false };
        vi.mocked(taskRepository.updateTaskRecord).mockResolvedValue(
            updatedTask,
        );

        await taskService.updateTask({ id: "task-1", completed: false });

        expect(taskRepository.updateTaskRecord).toHaveBeenCalledWith("task-1", {
            completed: false,
        });
    });

    it("returns undefined when the repository returns null", async () => {
        vi.mocked(taskRepository.updateTaskRecord).mockResolvedValue(null);

        const result = await taskService.updateTask({
            id: "missing",
            desc: "Updated",
        });

        expect(result).toBeUndefined();
    });

    it("throws when id is invalid", async () => {
        await expect(
            taskService.updateTask({ id: "", desc: "Updated" }),
        ).rejects.toThrow("Task id is required and must be a non-empty string.");
        expect(taskRepository.updateTaskRecord).not.toHaveBeenCalled();
    });
});

describe("deleteTask", () => {
    it("returns the deleted task from the repository", async () => {
        vi.mocked(taskRepository.deleteTaskRecord).mockResolvedValue(
            sampleTask,
        );

        const result = await taskService.deleteTask("task-1");

        expect(taskRepository.deleteTaskRecord).toHaveBeenCalledWith("task-1");
        expect(result).toEqual(sampleTask);
    });

    it("returns undefined when the repository returns null", async () => {
        vi.mocked(taskRepository.deleteTaskRecord).mockResolvedValue(null);

        const result = await taskService.deleteTask("missing");

        expect(result).toBeUndefined();
    });

    it("throws when id is invalid", async () => {
        await expect(taskService.deleteTask("")).rejects.toThrow(
            "Task id is required and must be a non-empty string.",
        );
        expect(taskRepository.deleteTaskRecord).not.toHaveBeenCalled();
    });
});
