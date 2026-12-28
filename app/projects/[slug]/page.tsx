import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectGrid, Shot, Tags } from "@/components/Blocks";
import { projects } from "@/lib/data";
import DownloadBox from "@/components/DownloadBox";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(p => ({ slug: p.slug }));
const find = async (params: Props["params"]) => { const { slug } = await params; return projects.find(p => p.slug === slug); };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await find(params);
  return p ? { title: p.name, description: p.summary, openGraph: { title: p.name, description: p.summary } } : {};
}
export default async function Page({ params }: Props) {
  const p = await find(params);
  if (!p) notFound();
  return (<article className="section space-y-10">
    <header className="space-y-3"><h1>{p.name}</h1><p>{p.summary}</p><p className="tag inline-block">Status: {p.status ?? "Not yet confirmed"}</p></header>
    <Shot src={p.screenshots?.[0]} name={p.name} />
    {p.screenshots && p.screenshots.length > 1 && <section><h2>Gallery</h2><div className="grid gap-4 sm:grid-cols-2">{p.screenshots.slice(1).map(s => <Shot key={s} src={s} name={p.name} />)}</div></section>}
    <section><h2>{p.features ? "Features" : "Topics to be documented"}</h2>{!p.features && <p className="mb-3">These are not yet verified against the source code.</p>}<Tags items={p.features ?? p.topics} /></section>
    {p.technologies && <section><h2>Technologies</h2><Tags items={p.technologies} /></section>}
    {p.architecture && <section><h2>Architecture</h2><p>{p.architecture}</p></section>}
    {p.challenges && <section><h2>Challenges and solutions</h2>{p.challenges.map(c => <div key={c.problem} className="mb-4"><h3>{c.problem}</h3><p>{c.solution}</p></div>)}</section>}
    <div className="flex flex-wrap gap-3">{p.repo && <a className="btn primary" href={p.repo}>View on GitHub</a>}</div>
    <DownloadBox name={p.name} url={p.demo} />
    <section><h2>Related projects</h2><ProjectGrid list={projects.filter(x => x.slug !== p.slug).slice(0, 2)} /></section>
  </article>);
}
