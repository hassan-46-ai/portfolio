import type { MetadataRoute } from "next";
import { projects, site } from "@/lib/data";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/projects", ...projects.map(p => `/projects/${p.slug}`)].map(path => ({ url: site.url + path }));
}
