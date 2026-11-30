import * as z from "zod";

export const UpdateUserSchema = z.object({
  name: z.string().trim().min(3, "Name must be at least 3 characters").max(20, "Name must be 20 characters or fewer"),
  email: z.string().trim().email("Enter a valid email address"),
  phone: z.string().trim().refine(
    (phone) => phone === "" || /^(002)?01[0125][0-9]{8}$/.test(phone),
    "Enter a valid Egyptian mobile number",
  ),
});

export const UpdateUserResponseSchema = z.object({
  message: z.string(),
  user: z.object({
    name: z.string(),
    email: z.string().email(),
    role: z.string(),
    phone: z.string().optional(),
  }),
});

export type UpdateUserValues = z.infer<typeof UpdateUserSchema>;
