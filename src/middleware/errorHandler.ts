import type { NextFunction, Request, Response } from "express";
import { getErrorMessage, sendError } from "../utils/httpErrors.js";

export function errorHandler(
    error: unknown,
    _request: Request,
    response: Response,
    _next: NextFunction,
) {
    const message = getErrorMessage(error);

    if (message.includes("required") || message.includes("must be")) {
        return sendError(response, 400, "VALIDATION_ERROR", message);
    }

    return sendError(response, 500, "INTERNAL_ERROR", message);
}
