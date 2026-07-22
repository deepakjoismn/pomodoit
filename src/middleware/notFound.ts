import type { Request, Response } from "express";
import { sendError } from "../utils/httpErrors.js";

export function notFoundHandler(_request: Request, response: Response) {
    return sendError(response, 404, "NOT_FOUND", "Route not found.");
}
