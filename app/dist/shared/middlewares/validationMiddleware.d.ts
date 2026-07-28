import type { Request, Response, NextFunction } from "express";
import { ZodType } from "zod";
interface Schema {
    body?: ZodType<any>;
    params?: ZodType<any>;
    query?: ZodType<any>;
}
export declare const validate: (schema: Schema) => (req: Request, res: Response, next: NextFunction) => void;
export {};
//# sourceMappingURL=validationMiddleware.d.ts.map