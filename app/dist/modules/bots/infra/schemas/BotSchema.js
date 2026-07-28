import { z } from "zod";
export const CreateBotSchema = z.object({
    ip: z.string().min(1),
    region: z.string().min(1),
    operatorName: z.string().optional(),
    isResidential: z.boolean().default(true),
    osInfo: z.string().optional(),
    version: z.string().optional(),
});
export const HoursQuerySchema = z.object({
    hours: z.coerce.number().int().positive().default(24),
});
//# sourceMappingURL=BotSchema.js.map