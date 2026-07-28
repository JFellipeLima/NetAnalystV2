import type { ApiErrorCode } from "../types/index.js";
export declare class AppError extends Error {
    readonly code: ApiErrorCode;
    readonly statusCode: number;
    readonly details?: Record<string, unknown> | undefined;
    constructor(message: string, code: ApiErrorCode, statusCode: number, details?: Record<string, unknown> | undefined);
}
export declare const Errors: {
    readonly badRequest: (message: string, details?: Record<string, unknown>) => AppError;
    readonly unauthorized: (message?: string) => AppError;
    readonly forbidden: (message?: string) => AppError;
    readonly notFound: (message?: string) => AppError;
    readonly conflict: (message: string) => AppError;
    readonly internal: (message?: string) => AppError;
    readonly serviceUnavailable: (message: string) => AppError;
};
//# sourceMappingURL=AppError.d.ts.map