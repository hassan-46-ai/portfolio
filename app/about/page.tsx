import type { Metadata } from "next";
import { Skills, Experience } from "@/components/Blocks";
export const metadata: Metadata = { title: "About", description: "Mohamed Hassan’s background, skills, experience and education." };
export default function About() {
  return (<><section className="section"><h1 className="mb-6">About me</h1><p className="max-w-2xl leading-8">I’m a Flutter Developer with a B.Sc. in Computer Science. My focus is mobile development with Flutter and Dart, including API integration and software architecture. Alongside development, I work in IT support and have programming teaching experience. I enjoy solving problems and keep learning as I build.</p></section><Skills /><Experience /></>);
}
