import { positiveId } from "../validation.js";
import { ValidationError } from "../errors/ValidationError.js";

export function parsePositiveIntId(value: unknown): number {
  if (typeof value !== "string" || !/^\d+$/.test(value)) {
    throw new ValidationError("INVALID_ID", "Id must be a positive integer");
  }
  return positiveId(Number(value));
}
