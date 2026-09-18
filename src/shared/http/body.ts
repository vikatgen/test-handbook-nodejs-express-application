import { ValidationError } from "../errors/ValidationError.js";

export function objectBody(value: unknown): Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new ValidationError("VALIDATION_ERROR", "Request body must be a JSON object");
  }
  return value as Record<string, unknown>;
}
