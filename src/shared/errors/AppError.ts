export type ErrorKind = "validation" | "notFound" | "conflict";

// HTTP status mapping belongs to the HTTP adapter, not the application layer.
export class AppError extends Error {
  constructor(
    public readonly code: string,
    message: string,
    public readonly kind: ErrorKind,
  ) {
    super(message);
    this.name = new.target.name;
  }
}
