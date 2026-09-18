import type { ErrorRequestHandler } from "express";
import { AppError, type ErrorKind } from "../errors/AppError.js";

const statuses: Record<ErrorKind, number> = { validation: 400, notFound: 404, conflict: 409 };

export const errorHandler: ErrorRequestHandler = (err: unknown, _req, res, next) => {
  if (res.headersSent) { next(err); return; }
  if (err instanceof AppError) {
    res.status(statuses[err.kind]).json({ error: { code: err.code, message: err.message } });
    return;
  }
  const type = typeof err === "object" && err !== null && "type" in err ? err.type : undefined;
  if (type === "entity.parse.failed") {
    res.status(400).json({ error: { code: "INVALID_JSON", message: "Request body must be valid JSON" } });
    return;
  }
  if (type === "entity.too.large") {
    res.status(413).json({ error: { code: "PAYLOAD_TOO_LARGE", message: "Request body is too large" } });
    return;
  }
  console.error(err);
  res.status(500).json({ error: { code: "INTERNAL_ERROR", message: "Something went wrong" } });
};
