import type { Metadata } from "next";
import { ProjectList } from "@/components/projects/project-list";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("Projects", "Security, CTF, mobile, and data projects built by Aldo Lim Saputra.", "/projects");

export default function ProjectsPage() {
  return (
    <>
      <header className="page-header"><div className="site-shell"><p className="path">~/projects</p><h1 className="page-title">Work built to solve concrete problems.</h1><p className="lede">Security tooling, CTF agents, market research, and the web and mobile apps I have built along the way.</p></div></header>
      <section className="section section-compact"><div className="site-shell"><ProjectList items={projects} /></div></section>
    </>
  );
}
