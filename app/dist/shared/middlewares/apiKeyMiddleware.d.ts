import type { Request, Response, NextFunction } from "express";
/**
 * Protects machine-to-machine (bot) endpoints with a shared API key
 * sent in the `x-api-key` header. Fails closed when BOT_API_KEY is not set.
 */
export declare function createApiKeyMiddleware(): (req: Request, res: Response, next: NextFunction) => void;
//# sourceMappingURL=apiKeyMiddleware.d.ts.map