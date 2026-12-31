import z from "zod";

const stripHtml = (value: string) => value.replace(/<[^>]*>/g, "").trim();

export const orderSchema = z.object({
  customer_name: z.string().trim().min(2).max(100).transform(stripHtml),
  customer_phone: z
    .string()
    .trim()
    .regex(
      /^(?:\+62|62|0)8[1-9][0-9]{7,11}$/,
      "Invalid Indonesian mobile number",
    ),
  items: z
    .array(
      z.object({
        menu_name: z.string().trim(),
        price: z.number().int().positive(),
        quantity: z.number().int().min(1),
        spice_level: z.string().trim(),
      }),
    )
    .min(1),
});

export type orderFormType = z.infer<typeof orderSchema>;
