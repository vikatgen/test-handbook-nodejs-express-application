import { AppError } from "./AppError.js";

export class NotFoundError extends AppError {
  constructor(code: string, message: string) {
    super(code, message, "notFound");
  }
}
