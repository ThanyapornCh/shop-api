import { NextFunction, Request, Response } from "express";
import { sendJSON } from "../utils/response";

export const notFound = (_req: Request, res: Response) =>
  sendJSON(res, 404, "route not found", null);

export const errorHandler = (err: Error, _req: Request, res: Response, _next: NextFunction) => {
  if(err.name === "CastError" || err.name === "ValidationError") {
    return sendJSON(res, 400, err.message || "bad request", null);
  }
  console.error(err);
  return sendJSON(res, 500, err.message || "internal server error", null);
};
