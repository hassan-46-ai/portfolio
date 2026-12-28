import { Resend } from "resend";
import { contactSchema } from "@/lib/contact";
const hits = new Map<string, number[]>(); // per server instance; use a shared store for strict limits
const reply = (status: number, error?: string) => Response.json({ ok: !error, error }, { status });
export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  const recent = (hits.get(ip) ?? []).filter(t => Date.now() - t < 600_000);
  if (recent.length >= 5) return reply(429, "Too many messages. Try again in a few minutes.");
  hits.set(ip, [...recent, Date.now()]);
  const parsed = contactSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return reply(400, "Check the form fields and try again.");
  const { name, email, subject, message, website } = parsed.data;
  if (website) return reply(400, "Your message was flagged as spam.");
  const { RESEND_API_KEY: key, CONTACT_TO_EMAIL: to, CONTACT_FROM_EMAIL: from } = process.env;
  if (!key || !to || !from) return reply(503, "The contact form isn’t set up yet. Your message was not sent.");
  try {
    const { error } = await new Resend(key).emails.send({ from, to, replyTo: email, subject: `Portfolio: ${subject}`, text: `From: ${name} <${email}>\n\n${message}` });
    if (error) return reply(502, "Your message couldn’t be sent. Please try again later.");
  } catch {
    return reply(502, "Your message couldn’t be sent. Please try again later.");
  }
  return reply(200);
}
