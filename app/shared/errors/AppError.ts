import type { ApiErrorCode } from "../types/index.js"

export class AppError extends Error {
  constructor(
    message: string,
    public readonly code: ApiErrorCode,
    public readonly statusCode: number,
    public readonly details?: Record<string, unknown>
  ) {
    super(message)
    this.name = "AppError"
  }
}

export const Errors = {
  badRequest: (message: string, details?: Record<string, unknown>) =>
    new AppError(message, "BAD_REQUEST", 400, details),
  unauthorized: (message = "Unauthorized") =>
    new AppError(message, "UNAUTHORIZED", 401),
  forbidden: (message = "Forbidden") =>
    new AppError(message, "FORBIDDEN", 403),
  notFound: (message = "Resource not found") =>
    new AppError(message, "NOT_FOUND", 404),
  conflict: (message: string) =>
    new AppError(message, "CONFLICT", 409),
  internal: (message = "Internal server error") =>
    new AppError(message, "INTERNAL_ERROR", 500),
  serviceUnavailable: (message: string) =>
    new AppError(message, "SERVICE_UNAVAILABLE", 503),
} as const
