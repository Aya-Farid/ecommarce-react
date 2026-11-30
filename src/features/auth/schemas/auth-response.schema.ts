import * as z from "zod";

export const AuthResponseSchema = z.object({
  message: z.string(),
  user: z.object({
    name: z.string(),
    email: z.string().email(),
    role: z.string(),
  }),
  token: z.string().min(1),
});
