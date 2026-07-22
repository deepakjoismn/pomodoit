import type { NextFunction, Request, Response } from "express";

type AsyncRequestHandler<
    TRequest extends Request = Request,
> = (
    request: TRequest,
    response: Response,
    next: NextFunction,
) => Promise<unknown>;

export function asyncHandler<TRequest extends Request = Request>(
    handler: AsyncRequestHandler<TRequest>,
) {
    return (request: Request, response: Response, next: NextFunction) => {
        handler(request as TRequest, response, next).catch(next);
    };
}
