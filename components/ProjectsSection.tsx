import Image from "next/image";
import { ArrowUpRight, Code2 } from "lucide-react";
import { FaJava } from "react-icons/fa6";
import { SiCplusplus, SiMysql, SiOpengl, SiRust, SiVulkan } from "react-icons/si";
import Portrait from "@/components/Portrait";
import { contributions, projects } from "@/lib/portfolio-data";

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="work-section content-width section-space"
      aria-labelledby="work-title"
    >
      <div className="projects-heading">
          <h2 id="work-title">
            My <span>projects.</span>
          </h2>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => (
          <a
            className={`project project-${index}${project.featured ? " project-featured" : ""} spotlight`}
            key={project.name}
            href={project.link}
            target="_blank"
            rel="noreferrer"
          >
            <div className="project-image">
              <Image
                src={project.image}
                alt=""
                fill
                sizes="(max-width: 760px) 100vw, 50vw"
              />
              {project.role && (
                <span className="project-kind project-role-tag">
                  {project.role}
                </span>
              )}
              <span className="project-open">
                <ArrowUpRight size={22} strokeWidth={2.5} aria-hidden="true" />
              </span>
            </div>
            <div className="project-info">
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              {project.highlights && (
                <ul className="project-highlights">
                  {project.highlights.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
              <div className="project-stack" aria-label="Technology stack">
                {project.tags.map((tag) => {
                  const Icon =
                    tag === "Rust" ? SiRust
                    : tag === "Java" ? FaJava
                    : tag === "MySQL" ? SiMysql
                    : tag === "C++" ? SiCplusplus
                    : tag === "OpenGL" ? SiOpengl
                    : tag === "Vulkan" ? SiVulkan
                    : Code2;
                  return <span key={tag}><Icon size={18} aria-hidden="true" />{tag}</span>;
                })}
              </div>
            </div>
          </a>
        ))}
      </div>
      <div className="contributions">
        <div className="contributions-intro">
          <h3>Mod contributions.</h3>
        </div>
        {contributions.map((mod) => (
          <a
            href={mod.link}
            key={mod.name}
            target="_blank"
            rel="noreferrer"
            className="mod-link spotlight"
          >
            <Portrait src={mod.icon} name={mod.name} size={48} />
            <div>
              <h4>{mod.name}</h4>
              <p>{mod.summary}</p>
            </div>
            <ArrowUpRight size={21} strokeWidth={2.5} aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
}
