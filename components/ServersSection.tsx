import { ArrowUpRight } from "lucide-react";
import Portrait from "@/components/Portrait";
import { formatMembers, servers } from "@/lib/portfolio-data";

export default function ServersSection() {
  const featured = servers.filter((server) => server.featured);
  const others = servers.filter((server) => !server.featured);
  return (
    <section
      id="servers"
      className="experience-section section-space"
      aria-labelledby="experience-title"
    >
      <div className="content-width">
        <div className="projects-heading">
          <h2 id="experience-title">
            Where I’ve <span>worked.</span>
          </h2>
        </div>
        <div className="experience-grid">
          {featured.map((server) => {
            const role = server.role || "Developer";
            const showStatus = !role
              .toLowerCase()
              .includes(server.status.toLowerCase());
            return (
              <article className="experience-card spotlight" key={server.name}>
                <div className="experience-head">
                  <Portrait src={server.icon} name={server.name} size={48} />
                  <div>
                    <h3>{server.name}</h3>
                    <div className="experience-meta">
                      <i
                        className={`experience-mark${server.status === "Working" ? " is-current" : ""}`}
                        aria-hidden="true"
                      />
                      <span>{role}</span>
                      {showStatus && (
                        <span className="experience-status">{server.status}</span>
                      )}
                      {server.members !== undefined && (
                        <span className="experience-members">
                          {formatMembers(server.members)} members
                        </span>
                      )}
                    </div>
                  </div>
                  {server.website && (
                    <a
                      href={server.website}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Visit ${server.name}`}
                    >
                      <ArrowUpRight size={20} strokeWidth={2.5} aria-hidden="true" />
                    </a>
                  )}
                </div>
                {server.work && <p>{server.work}</p>}
              </article>
            );
          })}
        </div>
      </div>
      <div className="community-strip">
        <h3>Also worked with</h3>
        <div
          className="community-marquee"
          tabIndex={0}
          aria-label="More servers and communities. Focus or hover to pause scrolling."
        >
          <div className="community-track">
            {[0, 1].map((copy) => (
              <ul
                className="community-group"
                key={copy}
                aria-hidden={copy === 1 ? true : undefined}
              >
                {others.map((server) => (
                  <li className="community-item" key={server.name}>
                    <Portrait src={server.icon} name={server.name} size={36} />
                    <span>{server.name}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
