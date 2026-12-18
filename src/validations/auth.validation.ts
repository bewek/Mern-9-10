import * as z from "zod";

export const registerValidation = z.object({
  name: z.string("Name is required").nonempty("Name is required"),
  email: z.email("Email is not valid"),
  password: z.string("Password is required").nonempty("Password is required"),
  phone: z.string("Phone is required").nonempty("Phone is required"),
});

export const loginValidation = z.object({
  email: z.email("Email is not valid"),
  password: z.string("Password is required").nonempty("Password is required"),
});

export type RegiterType = z.infer<typeof registerValidation>;
export type LoginType = z.infer<typeof loginValidation>;
