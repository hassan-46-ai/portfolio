import type { Metadata } from "next";
import { ProjectGrid } from "@/components/Blocks";
export const metadata: Metadata = { title: "Projects", description: "Mobile and software projects by Mohamed Hassan." };
export default function Projects() { return <section className="section"><h1 className="mb-8">Projects</h1><ProjectGrid /></section>; }
