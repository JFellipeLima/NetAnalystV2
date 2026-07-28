import type { Request, Response, NextFunction } from "express"
import { ZodError } from "zod"
import { AppError } from "../errors/AppError.js"
import type { ApiResponse } from "../types/index.js"

function isPrismaError(error: unknown): error is { code: string } {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    typeof (error as { code: unknown }).code === "string" &&
    (error as { code: string }).code.startsWith("P")
  )
}

export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  // Validation errors from Zod schemas
  if (error instanceof ZodError) {
    const response: ApiResponse = {
      error: {
        code: "BAD_REQUEST",
        message: "Validation failed",
        details: {
          issues: error.issues.map((issue) => ({
            field: issue.path.join("."),
            message: issue.message,
          })),
        },
      },
    }
    res.status(400).json(response)
    return
  }

  // Known application errors
  if (error instanceof AppError) {
    const response: ApiResponse = {
      error: {
        code: error.code,
        message: error.message,
        details: error.details,
      },
    }
    res.status(error.statusCode).json(response)
    return
  }

  // Malformed JSON body from express.json()
  if (error instanceof SyntaxError && "body" in error) {
    const response: ApiResponse = {
      error: { code: "BAD_REQUEST", message: "Invalid JSON body" },
    }
    res.status(400).json(response)
    return
  }

  // Prisma known request errors (duck-typed to avoid coupling to the generated client)
  if (isPrismaError(error)) {
    const prismaMap: Record<string, { status: number; message: string }> = {
      P2002: { status: 409, message: "Resource already exists" },
      P2003: { status: 400, message: "Related resource not found" },
      P2025: { status: 404, message: "Resource not found" },
    }
    const mapped = prismaMap[error.code]
    if (mapped) {
      const response: ApiResponse = {
        error: {
          code: mapped.status === 409 ? "CONFLICT" : mapped.status === 404 ? "NOT_FOUND" : "BAD_REQUEST",
          message: mapped.message,
        },
      }
      res.status(mapped.status).json(response)
      return
    }
  }

  // Unknown errors: log server-side, never leak internals to the client
  console.error("Unhandled error:", error)
  const response: ApiResponse = {
    error: { code: "INTERNAL_ERROR", message: "Internal server error" },
  }
  res.status(500).json(response)
}
