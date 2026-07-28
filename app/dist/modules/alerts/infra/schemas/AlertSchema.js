import { z } from "zod";
export const AlertTypeSchema = z.enum(["error", "latency", "regional_degradation", "bot_health"]);
export const SendAlertSchema = z.object({
    userId: z.number().int().positive(),
    domainId: z.number().int().positive().optional(),
    type: AlertTypeSchema.default("error"),
    domainUrl: z.string().min(1),
    statusCode: z.number().int().min(100).max(599),
    message: z.string().min(1),
});
export const UserAlertsParamsSchema = z.object({
    userId: z.coerce.number().int().positive(),
});
//# sourceMappingURL=AlertSchema.js.map