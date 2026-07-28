import { z } from "zod";
export declare const CreateBotSchema: z.ZodObject<{
    ip: z.ZodString;
    region: z.ZodString;
    operatorName: z.ZodOptional<z.ZodString>;
    isResidential: z.ZodDefault<z.ZodBoolean>;
    osInfo: z.ZodOptional<z.ZodString>;
    version: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const HoursQuerySchema: z.ZodObject<{
    hours: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
//# sourceMappingURL=BotSchema.d.ts.map