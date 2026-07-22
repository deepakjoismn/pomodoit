import type { Request } from "express";

export type IdParams = { id: string };
export type IdRequest = Request<IdParams>;
