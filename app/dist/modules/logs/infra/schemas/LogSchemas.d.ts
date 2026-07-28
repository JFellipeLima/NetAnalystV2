import { z } from "zod";
export declare const GetLogsSchema: z.ZodObject<{
    domain_id: z.ZodNumber;
}, z.core.$strip>;
export declare const CreateLogSchema: z.ZodObject<{
    domainId: z.ZodNumber;
    statusCode: z.ZodNumber;
    latencyMs: z.ZodNumber;
    method: z.ZodOptional<z.ZodEnum<{
        GET: "GET";
        HEAD: "HEAD";
        POST: "POST";
        PUT: "PUT";
        PATCH: "PATCH";
        DELETE: "DELETE";
    }>>;
    timings: z.ZodOptional<z.ZodObject<{
        dnsMs: z.ZodOptional<z.ZodNumber>;
        connectMs: z.ZodOptional<z.ZodNumber>;
        tlsMs: z.ZodOptional<z.ZodNumber>;
        ttfbMs: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
    tls: z.ZodOptional<z.ZodObject<{
        version: z.ZodOptional<z.ZodString>;
        issuer: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    serverHeader: z.ZodOptional<z.ZodString>;
    cdnHeader: z.ZodOptional<z.ZodString>;
    ageHeader: z.ZodOptional<z.ZodString>;
    botIP: z.ZodOptional<z.ZodString>;
    redirectChain: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
    redirectFinalURL: z.ZodOptional<z.ZodString>;
    ipFamilyUsed: z.ZodOptional<z.ZodEnum<{
        ipv4: "ipv4";
        ipv6: "ipv6";
    }>>;
    dnsTimeout: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
//# sourceMappingURL=LogSchemas.d.ts.map