import { existsSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import CvButton from "@/components/CvButton";
import Reveal from "@/components/Reveal";
import GitHubRepos from "@/components/GitHubRepos";
import { ProjectGrid, Skills, Experience } from "@/components/Blocks";
import { site } from "@/lib/data";
import { whatsapp } from "@/lib/whatsapp";
import { Suspense } from "react";
const icons: Record<string, typeof Mail> = { GitHub: Github, LinkedIn: Linkedin, Email: Mail };
const K = ({ children }: { children: string }) => <span className="font-semibold text-[#5FB0FF]">{children}</span>;
const fields = [["name", "'Mohamed Hassan'"], ["role", "'Flutter Developer'"], ["degree", "'B.Sc. Computer Science'"], ["skills", "['Dart', 'Bloc', 'REST APIs']"]];
export default function Home() {
  return (<>
    <section className="section grid items-center gap-12 lg:grid-cols-2">
      <Reveal className="min-w-0 space-y-7">
        <p className="inline-block rounded-full bg-soft px-4 py-1.5 font-semibold text-accent">{site.name}, {site.title}</p>
        <h1>Mobile apps, built with <span className="text-accent">Flutter.</span></h1>
        <p className="max-w-xl text-lg leading-8">{site.intro}</p>
        <div className="flex flex-wrap gap-3"><Link className="btn primary" href="/projects">View my projects</Link><CvButton /></div>
        <div className="flex gap-4">{site.links.map(([label, href]) => { const Icon = icons[label]; return <a key={label} href={href} aria-label={label} className="p-2 hover:text-accent"><Icon /></a>; })}</div>
      </Reveal>
      <div className="relative min-w-0 overflow-hidden rounded-3xl bg-[#177BDC] p-5 sm:p-10">
        <div aria-hidden="true" className="absolute -right-32 -top-40 h-[30rem] w-[30rem] rounded-full bg-gradient-to-bl from-[#8BBDEB] to-transparent" />
        <div aria-hidden="true" className="absolute -bottom-52 -left-40 h-[30rem] w-[30rem] rounded-full bg-gradient-to-tr from-transparent to-[#8BBDEB]/60" />
        <div className="relative mx-auto mb-6 grid h-28 w-28 place-items-center overflow-hidden rounded-full border-4 border-white bg-[#E3F0FB] text-sm text-[#0E2A47]">
          {existsSync(join(process.cwd(), "public/images/me.jpg")) ? <img src="/images/me.jpg" alt="Mohamed Hassan" className="h-full w-full object-cover" /> : "Your photo"}
        </div>
        <div className="relative overflow-hidden rounded-2xl bg-[#0E2A47] text-white shadow-2xl shadow-[#0E2A47]/40">
          <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
            {["bg-white", "bg-[#8BBDEB]", "bg-[#177BDC]"].map(c => <span key={c} aria-hidden="true" className={`h-3 w-3 rounded-full ${c}`} />)}
            <span className="ml-3 text-sm text-[#8BBDEB]">developer.dart</span>
          </div>
          <pre className="overflow-x-auto p-5 text-[13px] leading-8 sm:text-[15px]"><code>
            <K>class</K> Developer {"{\n"}
            {fields.map(([field, value]) => <span key={field}>{"  "}<K>final</K> {field} = <span className="text-[#BFE3FF]">{value}</span>;{"\n"}</span>)}
            {"}"}
          </code></pre>
        </div>
      </div>
    </section>
    <section className="section border-t border-ink/10"><h2>Featured projects</h2><ProjectGrid /></section>
    <section className="section grid gap-8 border-t border-ink/10 lg:grid-cols-2"><h2>From idea to working app.</h2><div><p className="text-lg leading-8">I hold a B.Sc. in Computer Science and work with Flutter and Dart on mobile applications, with interests in API integration, software architecture, problem-solving and continuous learning.</p><Link className="btn ghost mt-6" href="/about">More about me</Link></div></section>
    <Skills />
    <Experience />
    <section className="section"><h2>More on GitHub</h2><Suspense fallback={<p role="status">Loading repositories…</p>}><GitHubRepos /></Suspense></section>
    <section className="wrap pb-20"><div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-accent p-8 text-surface md:flex-row md:items-center md:p-14"><div><h2 className="!mb-3 !text-surface">Let’s work together.</h2><p>Have a role or a mobile project in mind? Message me on WhatsApp.</p></div>{whatsapp && <a className="btn bg-surface text-accent" href={whatsapp}>Chat on WhatsApp</a>}</div></section>
  </>);
}
