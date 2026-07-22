import type { Response } from "express";

export function sendError(
    response: Response,
    status: number,
    code: string,
    message: string,
) {
    return response.status(status).json({
        error: { code, message },
    });
}

export function getErrorMessage(error: unknown): string {
    return error instanceof Error
        ? error.message
        : "An unexpected error occurred";
}
