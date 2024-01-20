import { z } from "zod";
export const signupFormValidator = z
  .object({
    first_name: z.string().min(1, { message: "Enter first name" }),
    last_name: z.string().min(1, { message: "Enter last name" }),
    email: z.string().email("Enter valid email"),
    phone_number: z.string().min(10, "Enter valid phone number"),
    referral_code: z.string().optional(),
    phone_code: z.string().min(1, "Enter phone code"),
    client_type: z.string().min(1, "Enter user type"),
    password: z.string().min(8, "Enter password with at least 8 characters"),
    confirm_password: z
      .string()
      .min(8, "Enter password with at least 8 characters"),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "Passwords don't match",
    path: ["confirm_password"],
  });

  export const loginFormValidator = z
  .object({
    email: z.string().email("Enter valid email"),
    password: z.string().min(8, "Enter password with at least 8 characters"),
  })

  export const resetPasswordValidator = z
  .object({
    email: z.string().email("Enter valid email"),
    password: z.string().min(8, "Enter password with at least 8 characters"),
    confirm_password: z
      .string()
      .min(8, "Enter password with at least 8 characters"),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "Passwords don't match",
    path: ["confirm_password"],
  });

  export const forgetPasswordValidator = z
  .object({
    email: z.string().email("Enter valid email"),
  })