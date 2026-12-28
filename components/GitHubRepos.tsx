import { projects } from "@/lib/data";
const key = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
interface Repo { id: number; name: string; description: string | null; language: string | null; stargazers_count: number; html_url: string; fork: boolean }
const featured: string[] = []; // repository names to list first
export default async function GitHubRepos() {
  const user = process.env.GITHUB_USERNAME;
  if (!user) return <p>Repositories will appear here once a GitHub username is configured.</p>;
  let repos: Repo[];
  try {
    const res = await fetch(`https://api.github.com/users/${encodeURIComponent(user)}/repos?per_page=100&sort=updated`, { headers: { Accept: "application/vnd.github+json" }, next: { revalidate: 3600 } });
    if (res.status === 403 || res.status === 429) return <p role="alert">GitHub’s rate limit was reached. Please check back later.</p>;
    if (!res.ok) throw new Error(String(res.status));
    repos = await res.json();
  } catch {
    return <p role="alert">Repositories couldn’t be loaded from GitHub right now.</p>;
  }
  const list = repos.filter(r => !r.fork && !projects.some(p => p.repo?.replace(/\/$/, "").toLowerCase() === r.html_url.toLowerCase() || key(p.name) === key(r.name) || key(p.slug) === key(r.name))).sort((a, b) => Number(featured.includes(b.name)) - Number(featured.includes(a.name))).slice(0, 6);
  if (!list.length) return <p>No other public repositories to show.</p>;
  return <div className="grid gap-4 sm:grid-cols-2">{list.map(r => (
    <a key={r.id} href={r.html_url} className="card hover:border-accent"><h3 className="break-words">{r.name}</h3><p>{r.description ?? "No description."}</p>
      <p className="mt-3 flex gap-4 text-sm"><span>{r.language}</span>{r.stargazers_count > 0 && <span>★ {r.stargazers_count}</span>}</p></a>))}</div>;
}
