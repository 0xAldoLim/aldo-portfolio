import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { HexHero } from "@/components/hero/hex-hero";
import { ProjectList } from "@/components/projects/project-list";
import { CtfArchive } from "@/components/ctf/ctf-archive";
import { Terminal } from "@/components/terminal/terminal";
import { projects } from "@/data/projects";
import { experience } from "@/data/experience";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  const hasCv = fs.existsSync(path.join(process.cwd(), "public", "Aldo-Lim-Saputra-CV.pdf"));
  return (
    <>
      <section className="hero">
        <div className="site-shell">
          <HexHero />
          <div className="hero-foot">
            <p className="lede">Cybersecurity enthusiast pursuing a career in security, competing in CTFs, building technical tools, and documenting the process.</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/projects">View projects</Link>
              <Link className="button" href="/ctf">CTF results</Link>
              {hasCv ? <a className="button" href="/Aldo-Lim-Saputra-CV.pdf" download>Download CV</a> : null}
            </div>
            <div className="text-links">
              <a className="text-link" href={siteConfig.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a className="text-link" href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className="text-link" href={`mailto:${siteConfig.email}`}>Email</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="site-shell split">
          <h2 className="section-title">Learning through systems, tools, and competition.</h2>
          <div>
            <p className="body-copy">I am a Computer Science student specializing in Cyber Security at Asia Pacific University. I spend much of my technical time competing in CTFs, studying how systems fail, building security-focused tools, and improving my practical understanding of defensive and offensive security.</p>
            <Link className="text-link section-link" href="/about">More about me</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="site-shell">
          <div className="section-head">
            <h2 className="section-title">Tools built around real workflows.</h2>
            <Link className="text-link" href="/projects">All {projects.length} projects</Link>
          </div>
          <ProjectList items={projects.filter((project) => project.featured)} />
        </div>
      </section>

      <section className="section">
        <div className="site-shell">
          <div className="section-head">
            <h2 className="section-title">Competition is the practical lab.</h2>
            <Link className="text-link" href="/ctf">Complete CTF archive</Link>
          </div>
          <CtfArchive compact />
        </div>
      </section>

      <section className="section">
        <div className="site-shell">
          <div className="section-head">
            <h2 className="section-title">Where I have worked.</h2>
            <Link className="text-link" href="/about">Experience and training</Link>
          </div>
          <ol className="timeline">
            {experience.map((item) => (
              <li className="timeline-item" key={`${item.organization}-${item.role}`}>
                <span className="timeline-date">{item.dates}</span>
                <span className="timeline-role">{item.role}</span>
                <span className="timeline-org">{item.organization}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="site-shell split">
          <div>
            <h2 className="section-title">Query the portfolio.</h2>
            <p className="lede">Use familiar commands to explore my work, CTF results, skills, and contact details.</p>
          </div>
          <Terminal />
        </div>
      </section>

      <section className="section section-compact cta">
        <div className="site-shell split">
          <h2 className="section-title">Open to security opportunities.</h2>
          <div>
            <p className="body-copy">Interested in SOC, threat intelligence, security analysis, reverse engineering, incident response, and security engineering pathways.</p>
            <Link className="button button-primary section-link" href="/contact">Get in touch</Link>
          </div>
        </div>
      </section>
    </>
  );
}
