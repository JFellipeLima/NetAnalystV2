import { z } from "zod";
export declare const AlertTypeSchema: z.ZodEnum<{
    error: "error";
    latency: "latency";
    regional_degradation: "regional_degradation";
    bot_health: "bot_health";
}>;
export declare const SendAlertSchema: z.ZodObject<{
    userId: z.ZodNumber;
    domainId: z.ZodOptional<z.ZodNumber>;
    type: z.ZodDefault<z.ZodEnum<{
        error: "error";
        latency: "latency";
        regional_degradation: "regional_degradation";
        bot_health: "bot_health";
    }>>;
    domainUrl: z.ZodString;
    statusCode: z.ZodNumber;
    message: z.ZodString;
}, z.core.$strip>;
export declare const UserAlertsParamsSchema: z.ZodObject<{
    userId: z.ZodCoercedNumber<unknown>;
}, z.core.$strip>;
//# sourceMappingURL=AlertSchema.d.ts.map