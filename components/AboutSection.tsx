import Image from "next/image";
import { Bot, Globe, Pickaxe, Server } from "lucide-react";
import { services } from "@/lib/portfolio-data";

const icons = { server: Server, globe: Globe, pickaxe: Pickaxe, bot: Bot };

export default function AboutSection() {
  return (
    <section
      id="about"
      className="about-section content-width section-space"
      aria-labelledby="about-title"
    >
      <div className="projects-heading">
        <h2 id="about-title">
          What I <span>build.</span>
        </h2>
      </div>
      <div className="about-grid">
        <article className="about-card spotlight">
          <Image src="/profile.png" alt="" width={56} height={56} className="about-avatar" />
          <p className="about-lead">
            I’m Literal. I’ve been building for six years, mostly backend systems and
            websites, plus Minecraft mods and plugins because I genuinely enjoy making them.
          </p>
          <p>
            My backends are in Go or Rust and my front ends are in Next.js. Most of my
            work is for Minecraft servers and creators: plugins, websites, Discord bots
            and the systems that tie them together.
          </p>
          <div className="about-price">
            <span>Typical commission</span>
            <strong>€75 – €150</strong>
          </div>
        </article>
        {services.map((service) => {
          const Icon = icons[service.icon as keyof typeof icons];
          return (
            <article className="service-card spotlight" key={service.title}>
              <span className={`service-icon service-icon-${service.icon}`}>
                <Icon size={22} strokeWidth={2.2} aria-hidden="true" />
              </span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <span className="service-tools">{service.tools}</span>
            </article>
          );
        })}
      </div>
    </section>
  );
}
