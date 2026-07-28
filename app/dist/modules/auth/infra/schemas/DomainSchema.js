import { z } from "zod";
export const AddDomainSchema = z.object({
    email: z.string().email(),
    domain: z.object({
        url: z.string().min(1),
    }),
});
//# sourceMappingURL=DomainSchema.js.map