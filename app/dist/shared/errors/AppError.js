export class AppError extends Error {
    code;
    statusCode;
    details;
    constructor(message, code, statusCode, details) {
        super(message);
        this.code = code;
        this.statusCode = statusCode;
        this.details = details;
        this.name = "AppError";
    }
}
export const Errors = {
    badRequest: (message, details) => new AppError(message, "BAD_REQUEST", 400, details),
    unauthorized: (message = "Unauthorized") => new AppError(message, "UNAUTHORIZED", 401),
    forbidden: (message = "Forbidden") => new AppError(message, "FORBIDDEN", 403),
    notFound: (message = "Resource not found") => new AppError(message, "NOT_FOUND", 404),
    conflict: (message) => new AppError(message, "CONFLICT", 409),
    internal: (message = "Internal server error") => new AppError(message, "INTERNAL_ERROR", 500),
    serviceUnavailable: (message) => new AppError(message, "SERVICE_UNAVAILABLE", 503),
};
//# sourceMappingURL=AppError.js.map