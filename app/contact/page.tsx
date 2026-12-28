import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
export const metadata: Metadata = { title: "Contact", description: "Send Mohamed Hassan a message." };
export default function Page() { return <section className="section"><h1 className="mb-4">Contact me</h1><p className="mb-8">Send a message about a role or project.</p><ContactForm /></section>; }
