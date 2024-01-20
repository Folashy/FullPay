import { z } from "zod";
export const helpCenterValidator = z
  .object({
    first_name: z.string().min(1, { message: "Enter first name" }),
    last_name: z.string().min(1, { message: "Enter last name" }),
    email: z.string().email("Enter valid email"),
    request: z.string().min(1, { message: "Kindly enter request" }),
  })
  