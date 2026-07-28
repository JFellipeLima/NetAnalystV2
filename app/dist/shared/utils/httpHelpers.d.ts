import type { Response } from "express";
export declare function ok<T>(res: Response, data: T, meta?: Record<string, unknown>): void;
export declare function created<T>(res: Response, data: T): void;
export declare function noContent(res: Response): void;
export declare function badRequest(res: Response, message: string, details?: Record<string, unknown>): void;
export declare function unauthorized(res: Response, message?: string): void;
export declare function forbidden(res: Response, message?: string): void;
export declare function notFound(res: Response, message?: string): void;
export declare function conflict(res: Response, message: string): void;
export declare function internalError(res: Response, message?: string): void;
export declare function serviceUnavailable(res: Response, message: string): void;
//# sourceMappingURL=httpHelpers.d.ts.map