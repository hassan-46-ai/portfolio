import Link from "next/link";
import Image from "next/image";
import { projects, skills, type Project } from "@/lib/data";
export const Tags = ({ items }: { items: string[] }) => <ul className="flex flex-wrap gap-2">{items.map(i => <li key={i} className="tag">{i}</li>)}</ul>;
export const Shot = ({ src, name }: { src?: string; name: string }) => (
  <div className="mx-auto aspect-[9/19] w-44 overflow-hidden rounded-[2rem] border-[6px] border-ink bg-surface sm:w-52">
    {src ? <Image src={src} alt={`${name} screenshot`} width={416} height={878} className="h-full w-full object-cover" />
      : <div className="grid h-full place-items-center p-4 text-center text-sm">{name}<br />screenshot placeholder</div>}
  </div>
);
export const ProjectGrid = ({ list = projects }: { list?: Project[] }) => (
  <div className="grid gap-8 md:grid-cols-2">{list.map(p => (
    <Link key={p.slug} href={`/projects/${p.slug}`} className="group overflow-hidden rounded-2xl border border-ink/10 bg-surface hover:border-accent">
      <div className="h-80 overflow-hidden bg-soft pt-10"><div className="transition duration-300 group-hover:-translate-y-3 motion-reduce:transform-none"><Shot src={p.screenshots?.[0]} name={p.name} /></div></div>
      <div className="space-y-3 p-6"><h3 className="text-2xl">{p.name}</h3><p>{p.summary}</p>{p.technologies && <Tags items={p.technologies} />}</div>
    </Link>))}
  </div>
);
export const Skills = () => (
  <section id="stack" className="section border-t border-ink/10"><h2>Tools I build with</h2>
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{Object.entries(skills).map(([k, v]) => <div key={k} className="card"><h3 className="mb-4">{k}</h3><Tags items={v} /></div>)}</div>
  </section>
);
export const Experience = () => (
  <section className="section"><h2>Experience and education</h2>
    <div className="space-y-6 border-l border-ink/15 pl-6">
      <div><h3>IT Support, ICC Company</h3><p>Started February 2026</p><ul className="mt-2 list-disc pl-5"><li>Troubleshooting computer issues</li><li>Installing and configuring software</li><li>Basic network support</li><li>Hardware maintenance</li></ul></div>
      <div><h3>Programming Instructor, Infinity Code Academy</h3><p>Teaching programming.</p></div>
      <div><h3>B.Sc. in Computer Science</h3></div>
    </div>
  </section>
);
