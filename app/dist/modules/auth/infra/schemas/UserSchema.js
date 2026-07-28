import { z } from "zod";
export const UserSchema = z.object({
    name: z.string().min(1),
    email: z.string().email(),
    passkey: z.string().min(6),
});
export const LoginSchema = UserSchema.omit({ name: true });
export const UpdateUserSchema = z.object({
    email: z.string().email(),
    name: z.string().min(1).optional(),
    passkey: z.string().min(6).optional(),
    active: z.boolean().optional(),
});
export const EmailParamSchema = z.object({
    email: z.string().email(),
});
//# sourceMappingURL=UserSchema.js.map