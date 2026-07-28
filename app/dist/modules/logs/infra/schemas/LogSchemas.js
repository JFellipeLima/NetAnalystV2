import { z } from "zod";
export const GetLogsSchema = z.object({
    domain_id: z.number().int().nonnegative(),
});
export const CreateLogSchema = z.object({
    domainId: z.number().int().positive(),
    // 0 = unreachable (network error: DNS, refused, timeout)
    statusCode: z.number().int().min(0).max(599),
    latencyMs: z.number().nonnegative(),
    method: z.enum(["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE"]).optional(),
    timings: z.object({
        dnsMs: z.number().nonnegative().optional(),
        connectMs: z.number().nonnegative().optional(),
        tlsMs: z.number().nonnegative().optional(),
        ttfbMs: z.number().nonnegative().optional(),
    }).optional(),
    tls: z.object({
        version: z.string().optional(),
        issuer: z.string().optional(),
    }).optional(),
    serverHeader: z.string().optional(),
    cdnHeader: z.string().optional(),
    ageHeader: z.string().optional(),
    botIP: z.string().optional(),
    redirectChain: z.array(z.number().int()).optional(),
    redirectFinalURL: z.string().optional(),
    ipFamilyUsed: z.enum(["ipv4", "ipv6"]).optional(),
    dnsTimeout: z.boolean().optional(),
});
//# sourceMappingURL=LogSchemas.js.map