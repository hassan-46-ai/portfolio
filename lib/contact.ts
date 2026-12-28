import { z } from "zod";
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(80),
  email: z.string().trim().email("Enter a valid email address").max(120),
  subject: z.string().trim().min(3, "Enter a subject").max(120).regex(/^[^\r\n]*$/),
  message: z.string().trim().min(10, "Write at least 10 characters").max(4000),
  website: z.string().max(200).optional(),
});
export type Contact = z.infer<typeof contactSchema>;
