import { NextFunction, Request, Response } from "express";
import { TokenPayload, verifyToken } from "../utils/jwt";
import { sendJSON } from "../utils/response";

export interface AuthRequest extends Request {
  user?: TokenPayload;
}

// ต้องแนบ header: Authorization: Bearer <token>
export function authenticate(req: AuthRequest, res: Response, next: NextFunction) {
  const token: string | undefined = req.headers.authorization?.split("Bearer ")[1];
  if (!token) {
    return sendJSON(res, 401, "unauthorized", null);
  }
    try {
      const decoded = verifyToken(token);
      req.user = decoded;
      next();
    } catch (error) {
      console.error(error);
      return sendJSON(res, 401, "invalid token", null);
    }
}

export function requireAdmin(req: AuthRequest, res: Response, next: NextFunction) {
  if (req.user?.role !== "admin") {
    return sendJSON(res, 401, "forbidden", null);
  }
  next();
}


export function requireUser(req: AuthRequest, res: Response, next: NextFunction) {
  if (req.user?.role !== "user") {
    return sendJSON(res, 401, "forbidden", null);
  }
  next();
}
