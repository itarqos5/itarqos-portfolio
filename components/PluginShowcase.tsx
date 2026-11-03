import { Code2 } from "lucide-react";
import { FaJava } from "react-icons/fa6";
import { showcases } from "@/lib/portfolio-data";

export default function PluginShowcase() {
  return (
    <section
      id="plugins"
      className="showcase-section content-width"
      aria-labelledby="showcase-title"
    >
      <div className="projects-heading">
        <h2 id="showcase-title">
          Plugin <span>showcase.</span>
        </h2>
      </div>
      {showcases.map((plugin) => (
        <article className="showcase" key={plugin.name}>
          <video
            controls
            playsInline
            preload="none"
            poster={plugin.poster}
            aria-label={`${plugin.name} gameplay video`}
          >
            <source src={plugin.video} type="video/mp4" />
          </video>
          <div className="project-info">
            <h3>{plugin.name}</h3>
            <p>{plugin.description}</p>
            <div className="project-stack" aria-label="Technology stack">
              {plugin.tags.map((tag) => {
                const Icon = tag === "Java" ? FaJava : Code2;
                return <span key={tag}><Icon size={18} aria-hidden="true" />{tag}</span>;
              })}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
