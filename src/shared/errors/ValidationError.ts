import { AppError } from "./AppError.js";

export class ValidationError extends AppError {
  constructor(code: string, message: string) {
    super(code, message, "validation");
  }
}
