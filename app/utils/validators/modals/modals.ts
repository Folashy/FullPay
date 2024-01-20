import { z } from "zod";

export const dataFormValidator = z
.object({
    // data_type: z.array(z.string()),
    data_type: z.number().refine(value => value !== undefined && value > 0, {
        message: "Data type is required",
      }),
    phone: z.string().min(11, "Phone number must be 11 character").max(11, "Phone number must be 11 character"),
    // phone: z.number().refine(value => value !== undefined && value === 11, {
    //   message: "Your phone number must be 11 characters and contain numbers only",
    // })
    // amount: z
    // .string()
    // .min(2, "Your amount must be at least 5 characters")
    // .max(5, "Your amount must be at least 5 characters")
    // .refine(value => value.trim() !== '', {
    //   message: "Amount is required",
    // }),

});

export const airtimeFormValidator = z
.object({
    phone: z.string().min(11, "Your phone number must be 11 characters").max(11, "Your phone number must be 11 characters"),
    amount: z.number().refine(value => value !== undefined && value >= 50, {
        message: "Kindly input an amount of 50 Naira or more",
      }),
})

export const tvFormValidator = z.object({
  plan_id: z.number().refine(value => value !== undefined && value > 0, {
      message: "Bouquet is required",
    }),
    smartcard_number: z.string().refine(value => value.trim() !== '', {
      message: "Card number is required",
    }),
    // amount:z.number().refine(value => value !== undefined && value > 0, {
    //   message: "Kindly input an amount",
    // }),
})

export const electricityFormValidator = z
.object({
    // meter_type: z.array(z.string()),
    meter_type: z.string().refine(value => value.trim() !== '', {
        message: "Meter type is required",
      }),
    meter_no: z.string().refine(value => value.trim() !== '', {
        message: "Meter Number is required",
      }),
    // amount: z
    // .string()
    // .max(5, "Your amount must be at least 5 characters")
    // .refine(value => value.trim() !== '', {
    //   message: "Amount is required",
    // }),
    amount: z.number().refine(value => value !== undefined && value >= 500, {
      message: "Kindly input an amount of 500 Naira or more",
    }),
})

export const educationFormValidator = z.object({
    quantity: z.number().refine(value => value !== undefined && value > 0, {
      message: "Quantity is required",
    }),
    amount: z.string()
      .max(5, "Your amount must be at least 5 characters")
      .refine(value => value.trim() !== '', {
        message: "Amount is required",
      }),
  });

  export const buyDataValidator = z.object({
    plan_id: z.string().min(2, "code"),
    phone: z.string().min(11, "Phone number must be 11 character").max(11, "Phone number must be 11 character"),
    });
    
  