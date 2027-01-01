const raw = (process.env.NEXT_PUBLIC_WHATSAPP ?? "").trim().replace(/^@/, "");
const id = /^[+\d\s()-]+$/.test(raw) ? raw.replace(/\D/g, "") : raw; // username or phone number
export const whatsapp = id ? `https://wa.me/${encodeURIComponent(id)}` : "";
