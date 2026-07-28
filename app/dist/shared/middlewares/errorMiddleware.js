import { ZodError } from "zod";
import { AppError } from "../errors/AppError.js";
function isPrismaError(error) {
    return (typeof error === "object" &&
        error !== null &&
        "code" in error &&
        typeof error.code === "string" &&
        error.code.startsWith("P"));
}
export function errorHandler(error, _req, res, _next) {
    // Validation errors from Zod schemas
    if (error instanceof ZodError) {
        const response = {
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
        };
        res.status(400).json(response);
        return;
    }
    // Known application errors
    if (error instanceof AppError) {
        const response = {
            error: {
                code: error.code,
                message: error.message,
                details: error.details,
            },
        };
        res.status(error.statusCode).json(response);
        return;
    }
    // Malformed JSON body from express.json()
    if (error instanceof SyntaxError && "body" in error) {
        const response = {
            error: { code: "BAD_REQUEST", message: "Invalid JSON body" },
        };
        res.status(400).json(response);
        return;
    }
    // Prisma known request errors (duck-typed to avoid coupling to the generated client)
    if (isPrismaError(error)) {
        const prismaMap = {
            P2002: { status: 409, message: "Resource already exists" },
            P2003: { status: 400, message: "Related resource not found" },
            P2025: { status: 404, message: "Resource not found" },
        };
        const mapped = prismaMap[error.code];
        if (mapped) {
            const response = {
                error: {
                    code: mapped.status === 409 ? "CONFLICT" : mapped.status === 404 ? "NOT_FOUND" : "BAD_REQUEST",
                    message: mapped.message,
                },
            };
            res.status(mapped.status).json(response);
            return;
        }
    }
    // Unknown errors: log server-side, never leak internals to the client
    console.error("Unhandled error:", error);
    const response = {
        error: { code: "INTERNAL_ERROR", message: "Internal server error" },
    };
    res.status(500).json(response);
}
//# sourceMappingURL=errorMiddleware.js.map