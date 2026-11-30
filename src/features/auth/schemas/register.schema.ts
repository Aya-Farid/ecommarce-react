import * as z from "zod";

export const RegisterSchema = z
  .object({
    name: z
      .string()
      .nonempty("Name is Required")
      .min(3, "Name must be at least 3 characters")
      .max(20, "Name must be 20 characters or fewer"),
    email: z
      .string()
      .nonempty("Email is Required")
      .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email address"),
    password: z
      .string()
      .nonempty("Password is Required")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z0-9]).{8,}$/,
        "Use at least 8 characters with lowercase, uppercase, a number, and a symbol",
      ),
    rePassword: z.string().nonempty("Password is Required"),
    phone: z
      .string()
      .nonempty("Phone is Required")
      .regex(/^(002)?01[0125][0-9]{8}$/, "Enter a valid Egyptian mobile number"),
  })
  .refine((data) => data.password === data.rePassword, {
    error: "Confirm Password not Match",
    path: ["rePassword"],
  });

export type RegisterFormValues = z.infer<typeof RegisterSchema>;
