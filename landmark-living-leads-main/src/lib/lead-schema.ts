import { z } from "zod";

/** Digits with an optional leading +, as the visitor meant them. */
function cleanPhone(value: string) {
  return value.replace(/[\s.()-]/g, "");
}

export const leadSchema = z.object({
  name: z.string().trim().min(1, "Bạn cho biết tên nhé.").max(100, "Tên hơi dài, bạn rút gọn nhé."),
  phone: z
    .string()
    .max(30, "Số điện thoại chưa đúng.")
    .transform(cleanPhone)
    // Vietnamese numbers start with 0; buyers abroad may write a country code.
    .refine((value) => /^(0\d{9,10}|\+?[1-9]\d{9,14})$/.test(value), "Số điện thoại chưa đúng."),
  need: z.string().trim().max(1000, "Nội dung hơi dài, bạn rút gọn nhé."),
  // Hidden from people; only bots fill it in.
  website: z.string().max(200),
});

export type Lead = z.output<typeof leadSchema>;
