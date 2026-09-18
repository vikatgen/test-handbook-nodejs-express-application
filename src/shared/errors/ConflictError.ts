import { AppError } from "./AppError.js";

export class ConflictError extends AppError {
  constructor(code: string, message: string) {
    super(code, message, "conflict");
  }
}
