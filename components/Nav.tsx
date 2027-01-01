"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { whatsapp } from "@/lib/whatsapp";
import { Menu, X } from "lucide-react";
const items = [["/", "Home"], ["/about", "About"], ["/projects", "Projects"]];
export default function Nav({ cv }: { cv: ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-20 border-b border-ink/10 bg-bg/90 backdrop-blur">
      <nav className="wrap flex flex-wrap items-center justify-between py-3" aria-label="Main">
        <Link href="/" className="rounded-lg bg-accent px-2.5 py-1.5 font-bold text-surface" aria-label="Mohamed Hassan, home">MH</Link>
        <button className="p-2 text-ink md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
        <div id="menu" className={`${open ? "flex" : "hidden"} w-full flex-col gap-4 pt-4 md:flex md:w-auto md:flex-row md:items-center md:pt-0`}>
          {items.map(([href, label]) => {
            const active = href === "/" ? path === "/" : path.startsWith(href);
            return <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined} className={active ? "text-ink" : "hover:text-ink"}>{label}</Link>;
          })}
          {whatsapp && <a href={whatsapp} className="hover:text-ink">WhatsApp</a>}
          {cv}
        </div>
      </nav>
    </header>
  );
}
