import Portrait from "@/components/Portrait";
import { servers } from "@/lib/portfolio-data";

export default function ServersSection() {
  return (
    <section
      id="servers"
      className="community-strip"
      aria-labelledby="experience-title"
    >
      <h2 id="experience-title">Servers &amp; communities I’ve worked with</h2>
      <div className="community-marquee" tabIndex={0} aria-label="Server and community list. Focus or hover to pause scrolling.">
        <div className="community-track">
          {[0, 1].map((copy) => (
            <ul className="community-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
              {servers.map((server) => (
                <li className="community-item" key={server.name}>
                  <Portrait src={server.icon} name={server.name} size={36} />
                  {server.website ? (
                    <a href={server.website} target="_blank" rel="noreferrer" tabIndex={copy === 1 ? -1 : undefined}>
                      {server.name}
                    </a>
                  ) : <span>{server.name}</span>}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
