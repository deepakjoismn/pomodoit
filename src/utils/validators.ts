export function validateDesc(desc: unknown): string {
    if (typeof desc !== "string" || desc.trim() === "") {
        throw new Error(
            "Task description is required and must be a non-empty string.",
        );
    }
    return desc.trim();
}

export function validateId(id: unknown): string {
    if (typeof id !== "string" || id.trim() === "") {
        throw new Error("Task id is required and must be a non-empty string.");
    }
    return id.trim();
}

export function validateCompleted(completed: unknown): boolean {
    if (typeof completed !== "boolean") {
        throw new Error("Task completed status must be a boolean.");
    }
    return completed;
}
