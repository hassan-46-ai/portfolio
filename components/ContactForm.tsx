"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type Contact } from "@/lib/contact";
const fields = [["name", "Full name", "name"], ["email", "Email address", "email"], ["subject", "Subject", "off"], ["message", "Message", "off"]] as const;
export default function ContactForm() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<Contact>({ resolver: zodResolver(contactSchema) });
  const [result, setResult] = useState<{ ok: boolean; text: string }>();
  const send = handleSubmit(async data => {
    setResult(undefined);
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const body: { ok: boolean; error?: string } = await res.json();
      if (!res.ok || !body.ok) return setResult({ ok: false, text: body.error ?? "Message not sent." });
      reset(); setResult({ ok: true, text: "Message sent. Thank you." });
    } catch { setResult({ ok: false, text: "Message not sent. Check your connection and try again." }); }
  });
  return (<form onSubmit={send} noValidate className="max-w-xl space-y-4">
    {fields.map(([id, label, auto]) => { const props = { id, className: "field", autoComplete: auto, "aria-invalid": !!errors[id], ...register(id) };
      return <div key={id}><label htmlFor={id}>{label}</label>{id === "message" ? <textarea rows={6} {...props} /> : <input type={id === "email" ? "email" : "text"} {...props} />}{errors[id] && <p role="alert" className="text-sm text-red-700">{errors[id]?.message}</p>}</div>; })}
    <input {...register("website")} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
    <button className="btn primary" disabled={isSubmitting}>{isSubmitting ? "Sending…" : "Send message"}</button>
    <p role="status" className={result?.ok ? "text-accent" : "text-red-700"}>{result?.text}</p>
  </form>);
}
