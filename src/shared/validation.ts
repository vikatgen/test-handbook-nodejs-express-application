import { ValidationError } from "./errors/ValidationError.js";

// PostgreSQL/Prisma Int columns are signed 32-bit integers.
export const MAX_INT = 2_147_483_647;

export function positiveId(value: unknown): number {
  if (typeof value !== "number" || !Number.isInteger(value) || value <= 0 || value > MAX_INT) {
    throw new ValidationError("INVALID_ID", "Id must be a positive 32-bit integer");
  }
  return value;
}

export function requiredText(value: unknown, field: string): string {
  if (typeof value !== "string" || !value.trim()) {
    throw new ValidationError("VALIDATION_ERROR", `${field} must be a non-empty string`);
  }
  return value.trim();
}

export function emailInput(value: unknown): string {
  if (value === undefined || value === null || value === "") {
    throw new ValidationError("VALIDATION_ERROR", "Email is required");
  }
  if (typeof value !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
    throw new ValidationError("INVALID_EMAIL", "Email format is invalid");
  }
  return value.trim().toLowerCase();
}

export function capacityInput(value: unknown): number {
  if (typeof value !== "number" || !Number.isInteger(value) || value <= 0 || value > MAX_INT) {
    throw new ValidationError("INVALID_CAPACITY", "Capacity must be a positive 32-bit integer");
  }
  return value;
}
