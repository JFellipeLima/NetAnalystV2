import { z } from "zod";
export declare const AddDomainSchema: z.ZodObject<{
    email: z.ZodString;
    domain: z.ZodObject<{
        url: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
//# sourceMappingURL=DomainSchema.d.ts.map