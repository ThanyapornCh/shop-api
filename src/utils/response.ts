import { Response } from "express";

// รูปแบบ response กลางของทุก endpoint
export interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
}

export function sendJSON<T>(res: Response, status: number, message: string, data: T) {
  const body: ApiResponse<T> = { status, message, data };
  return res.status(status).json(body);
}

// ไม่มีรายการ -> [] 200, มีหลายรายการ -> [{...}] 200
export const sendList = <T>(res: Response, items: T[] = []) =>
  sendJSON(res, 200, "success", items);

// ไม่พบรายการเดียว -> null 400, พบ -> {...} 200
export const sendOne = <T>(res: Response, item: T | null | undefined) =>
  item == null
    ? sendJSON(res, 400, "not found", null)
    : sendJSON(res, 200, "success", item);

// บันทึกสำเร็จ -> {...} 201
export const sendCreated = <T>(res: Response, item: T) =>
  sendJSON(res, 201, "success", item);

export const sendNotImplemented = (res: Response) =>
  sendJSON(res, 501, "not implemented", null);
