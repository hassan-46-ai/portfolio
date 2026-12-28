import "@fontsource-variable/inter";
import "./globals.css";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import CvButton from "@/components/CvButton";
import { site } from "@/lib/data";
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.title}`, template: `%s | ${site.name}` },
  description: "Portfolio of Mohamed Hassan, a Flutter Developer building responsive, user-focused mobile applications.",
  openGraph: { type: "website", siteName: site.name },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en"><body>
      <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
      <Nav cv={<CvButton />} />
      <main id="main" className="min-h-screen">{children}</main>
      <footer className="wrap border-t border-ink/10 py-8 text-sm">{site.name}, {site.title}</footer>
    </body></html>
  );
}
