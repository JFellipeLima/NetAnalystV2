/**
 * Shared domain types and HTTP response contracts
 */
export type ApiErrorCode = "BAD_REQUEST" | "UNAUTHORIZED" | "FORBIDDEN" | "NOT_FOUND" | "CONFLICT" | "INTERNAL_ERROR" | "SERVICE_UNAVAILABLE";
export interface ApiError {
    code: ApiErrorCode;
    message: string;
    details?: Record<string, unknown>;
}
export interface ApiResponse<T = unknown> {
    data?: T;
    error?: ApiError;
    meta?: Record<string, unknown>;
}
export type AlertStatus = "pending" | "sent" | "read";
export type HttpMethod = "GET" | "HEAD" | "POST" | "PUT" | "PATCH" | "DELETE";
export interface JwtPayload {
    userId: number;
    email: string;
}
declare global {
    namespace Express {
        interface Request {
            user?: JwtPayload;
        }
    }
}
export {};
//# sourceMappingURL=index.d.ts.map