import { z } from "zod";

const stripHtml = (value: string) => value.replace(/<[^>]*>/g, "").trim();
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Nama minimal 2 karakter" })
    .max(100, { message: "Maksimal karakter tercapai (100 max)" })
    .transform(stripHtml),
  email: z
    .string()
    .trim()
    .email({ message: "Masukkan alamat email yang valid" })
    .max(254, { message: "Maksimal 254 karakter" })
    .toLowerCase(),
  message: z
    .string()
    .trim()
    .min(10, { message: "Pesan minimal 10 karakter" })
    .max(1000, { message: "Maksimum pesan tercapai (1000 karakter)" })
    .transform(stripHtml),
});

export type contactFormType = z.infer<typeof contactSchema>;
