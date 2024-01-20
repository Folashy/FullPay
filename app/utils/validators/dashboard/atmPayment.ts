import { z } from "zod";
export const atmPaymentFormValidator = z
  .object({
    amount: z.string().min(1, { message: "Enter amount" }),
    total: z.string().min(1, { message: "Enter total amount" }),
    gateway: z.string().min(1, { message: "Select gateway" }),
  })