"use client";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { animate, onScroll, spring, utils } from "animejs";
import {
  motion,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Code2,
  Copy,
  FolderOpen,
  Menu,
  MessageSquare,
  Wrench,
  X,
} from "lucide-react";
import { FaDiscord, FaGithub, FaYoutube, FaJava } from "react-icons/fa6";
import { SiRust, SiTypescript, SiPython, SiJavascript, SiMysql, SiCplusplus } from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";
import {
  projects,
  contributions,
  servers,
  clientReviews,
  creatorReviews,
  skills,
  technologies,
} from "@/lib/portfolio-data";
const discord = "https://discord.com/users/1179751802393079838";
const github = "https://github.com/itarqos5";
const navigation = [
  { label: "Work", id: "projects", icon: FolderOpen },
  { label: "Experience", id: "servers", icon: BriefcaseBusiness },
  { label: "Reviews", id: "creator-reviews", icon: MessageSquare },
  { label: "Toolkit", id: "skills", icon: Wrench },
];
const skillIcons = [
  SiJavascript,
  SiTypescript,
  SiPython,
  SiRust,
  FaJava,
  TbBrandCSharp,
  SiCplusplus,
];
const languageNotes = [
  { color: "#f2d66b", title: "The interactive side.", detail: "JavaScript for the web, with React, Express, and Svelte.", tools: "React · Express · Svelte" },
  { color: "#7bbcf5", title: "A little more structure.", detail: "TypeScript brings types to JavaScript applications and the modern web stack.", tools: "Next.js · React · TypeScript" },
  { color: "#99c9a7", title: "Small scripts. Useful services.", detail: "Python for scripts and backend services, with Django, FastAPI, and Flask.", tools: "Django · FastAPI · Flask" },
  { color: "#eba88a", title: "Closer to the metal.", detail: "KrakenMC brings a Minecraft server and proxy together in Rust.", tools: "KrakenMC · Server infrastructure" },
  { color: "#e8b47a", title: "Behind the blocks.", detail: "Minecraft plugins, MySQL support, and networking with Netty. Java is behind Essentials-MySQL and Vector.", tools: "Java 21 · Netty 4 · MySQL" },
  { color: "#c2a5ee", title: "Another tool for the job.", detail: "C# is part of my language toolkit, alongside Java and C++.", tools: "C# · Application development" },
  { color: "#91b9e8", title: "Down to the details.", detail: "C++ rounds out the systems side of my language toolkit.", tools: "C++ · Systems programming" },
];
function LanguageDock({ active, onSelect, quiet }: {
  active: number;
  onSelect: (index: number) => void;
  quiet: boolean;
}) {
  const dockRef = useRef<HTMLDivElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);
  const waveRef = useRef<HTMLDivElement>(null);
  const positioned = useRef(false);

  useLayoutEffect(() => {
    const dock = dockRef.current;
    const highlight = highlightRef.current;
    const wave = waveRef.current;
    const button = dock?.querySelector<HTMLButtonElement>('[aria-pressed="true"]');
    if (!dock || !highlight || !wave || !button) return;
    const animations: ReturnType<typeof animate>[] = [];
    const bounds = () => ({ x: button.offsetLeft, y: button.offsetTop, width: button.offsetWidth, height: button.offsetHeight });
    const color = languageNotes[active].color;

    if (!positioned.current || quiet) {
      utils.set(highlight, { ...bounds(), backgroundColor: color, scaleX: 1, scaleY: 1 });
      utils.set(wave, { opacity: 0 });
    } else {
      // Measure the live position, including interrupted moves, rather than the last tab.
      const target = bounds();
      const transform = new DOMMatrixReadOnly(getComputedStyle(highlight).transform);
      const dx = target.x - transform.m41;
      const dy = target.y - transform.m42;
      const distance = Math.hypot(dx, dy);
      const travel = Math.min(distance / Math.max(target.width, 1), 6);
      const duration = 360 + Math.sqrt(travel) * 150;
      const stretch = 0.012 + Math.min(travel / 6, 1) * 0.028;
      const horizontal = Math.abs(dx) >= Math.abs(dy);
      const settle = spring({ duration, bounce: 0.12 + Math.min(travel / 6, 1) * 0.08 });
      animations.push(animate(highlight, {
        ...target,
        ease: settle,
      }));
      animations.push(animate(highlight, {
        scaleX: [
          { to: horizontal ? 1 + stretch : 1 - stretch / 2, duration: duration * 0.24, ease: "outSine" },
          { to: 1, duration: duration * 0.76, ease: "outCubic" },
        ],
        scaleY: [
          { to: horizontal ? 1 - stretch / 2 : 1 + stretch, duration: duration * 0.24, ease: "outSine" },
          { to: 1, duration: duration * 0.76, ease: "outCubic" },
        ],
      }));
      animations.push(animate(highlight, { backgroundColor: color, duration, ease: "inOutSine" }));
      // A feathered bloom spreads the incoming color without a visible wipe edge.
      wave.style.background = `radial-gradient(ellipse, ${color} 20%, ${color}00 72%)`;
      animations.push(animate(wave, {
        scale: [0.15, 1.8],
        opacity: [{ from: 0, to: 0.85, duration: duration * 0.3 }, { to: 0, duration: duration * 0.7 }],
        duration,
        ease: "outCubic",
      }));
    }
    highlight.style.visibility = "visible";
    positioned.current = true;

    // Keep the selection aligned when the dock wraps onto two rows on phones.
    let firstResize = true;
    const observer = new ResizeObserver(() => {
      if (firstResize) { firstResize = false; return; }
      animations.forEach(animation => animation.cancel());
      utils.set(highlight, { ...bounds(), backgroundColor: color, scaleX: 1, scaleY: 1 });
      utils.set(wave, { opacity: 0 });
    });
    observer.observe(dock);
    return () => {
      observer.disconnect();
      animations.forEach(animation => animation.cancel());
    };
  }, [active, quiet]);

  return (
    <div ref={dockRef} className="language-dock" role="group" aria-label="Choose a language">
      <div ref={highlightRef} className="language-highlight" aria-hidden="true">
        <div ref={waveRef} className="language-color-wave" />
      </div>
      {skills.map((skill, index) => {
        const Icon = skillIcons[index];
        return (
          <button key={skill} aria-pressed={active === index} onClick={() => onSelect(index)}>
            <Icon aria-hidden="true" />
            <span>{skill}</span>
          </button>
        );
      })}
    </div>
  );
}

function Portrait({
  src,
  name,
  size = 44,
}: {
  src: string;
  name: string;
  size?: number;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <span className="portrait" style={{ width: size, height: size }}>
      {failed ? (
        <span>{name.slice(0, 2)}</span>
      ) : (
        <Image
          src={src}
          alt={name}
          width={size}
          height={size}
          unoptimized
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}
export default function PortfolioExperience() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [activeLanguage, setActiveLanguage] = useState(3);
  const LanguageIcon = skillIcons[activeLanguage];
  const languageNote = languageNotes[activeLanguage];
  const [expandedCreator, setExpandedCreator] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const reducedMotion = useReducedMotion();
  const quiet = !!reducedMotion;
  const heroRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1.035, 1.16]);
  useEffect(() => {
    const header = headerRef.current;
    const hero = heroRef.current;
    if (!header || !hero || quiet) return;

    // Follow scroll progress with damped catch-up so long anchor jumps don't snap the navbar.
    const scroll = onScroll({
      target: hero,
      enter: "top top",
      leave: "top+=100 bottom",
      sync: 0.18,
    });
    const morph = animate(header, {
      "--nav-progress": [0, 1],
      backgroundColor: ["#232b33", "#111920"],
      boxShadow: ["0px 0px 0px 0px rgba(0,0,0,0)", "0px 8px 28px 0px rgba(0,0,0,0.28)"],
      duration: 1000,
      ease: "linear",
      autoplay: scroll,
    });
    return () => {
      scroll.revert();
      morph.revert();
    };
  }, [quiet]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (copyTimer.current) clearTimeout(copyTimer.current);
    };
  }, []);
  async function copyDiscord() {
    try {
      await navigator.clipboard.writeText(discord);
      setCopied(true);
      setCopyError(false);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopyError(true);
    }
  }
  return (
    <MotionConfig reducedMotion={quiet ? "always" : "user"}>
      <div className={`site-shell${quiet ? " motion-paused" : ""}`}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <header ref={headerRef} className="site-header">
          <nav className="nav-shell" aria-label="Main navigation">
            <a href="#hero" className="brand" aria-label="Literal home">
              <Image src="/literal-avatar.png" alt="" width={44} height={44} className="nav-avatar" />
              <span>literal<span className="brand-dot">.</span></span>
            </a>
            <div className="desktop-nav">
              {navigation.map(({ label, id, icon: Icon }) => (
                <a key={id} href={`#${id}`}>
                  <Icon size={20} strokeWidth={2.25} aria-hidden="true" />
                  {label}
                </a>
              ))}
            </div>
            <div className="nav-actions">
              <a
                className="nav-github"
                href={github}
                target="_blank"
                rel="noreferrer"
                aria-label="View Literal on GitHub"
              >
                <FaGithub size={28} aria-hidden="true" />
              </a>
              <a
                className="nav-contact"
                aria-label="Let’s talk on Discord"
                href={discord}
                target="_blank"
                rel="noreferrer"
              >
                <FaDiscord size={24} aria-hidden="true" /> <span className="nav-contact-label">Let’s talk</span>{" "}
                <ArrowUpRight size={20} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" />
              </a>
              <button
                className="menu-toggle"
                aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </nav>
          {menuOpen && (
            <div id="mobile-nav" className="mobile-nav">
              {navigation.map(({ label, id, icon: Icon }) => (
                <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
                  <span className="nav-label">
                    <Icon size={20} strokeWidth={2.25} aria-hidden="true" />
                    {label}
                  </span>
                  <ArrowUpRight size={18} />
                </a>
              ))}
            </div>
          )}
        </header>
        <main id="main">
          <section
            id="hero"
            className="hero"
            ref={heroRef}
            aria-labelledby="hero-title"
          >
            <motion.div
              className="hero-scene"
              style={quiet ? {} : { y: sceneY, scale: sceneScale }}
            >
              <Image
                src="/minecraft/complementary-ocean.webp"
                alt=""
                fill
                priority
                sizes="100vw"
                unoptimized
                className="scene-image"
              />
            </motion.div>
            <div className="hero-shade" />

            <div className="hero-content">
              <h1 id="hero-title">
                <span className="hero-greeting">Hey, I’m</span>
                <span className="hero-name">Literal.</span>
              </h1>
              <p className="hero-role">
                Full-stack developer. Minecraft enthusiast.
              </p>
              <p className="hero-description">
                I build Minecraft plugins, server infrastructure, and websites.
              </p>
              <div className="hero-actions">
                <a href="#projects" className="button-secondary">
                  Explore my work <ArrowDown size={20} strokeWidth={2.5} aria-hidden="true" />
                </a>
                <a
                  href={discord}
                  target="_blank"
                  rel="noreferrer"
                  className="button-primary"
                >
                  <FaDiscord size={25} aria-hidden="true" /> Let’s talk
                  <ArrowUpRight size={20} strokeWidth={3} aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>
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
                  className={`project project-${index}${project.archived ? " project-archived" : ""}`}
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
                      unoptimized
                      sizes="(max-width: 760px) 100vw, 50vw"
                    />
                    {project.archived && (
                      <span
                        className="project-kind project-archived-tag"
                        title="No longer maintained"
                      >
                        Archived
                      </span>
                    )}
                    <span className="project-open">
                      <ArrowUpRight size={22} strokeWidth={2.5} aria-hidden="true" />
                    </span>
                  </div>
                  <div className="project-info">
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <div className="project-stack" aria-label="Technology stack">
                      {project.tags.map((tag) => {
                        const Icon = tag === "Rust" ? SiRust : tag === "Java" ? FaJava : tag === "MySQL" ? SiMysql : Code2;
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
                  className="mod-link"
                >
                  <Portrait src={mod.icon} name={mod.name} size={48} />
                  <div>
                    <h4>{mod.name}</h4>
                    <p>{mod.name === "wWaypoints" ? "Waypoints for Minecraft" : "Tools for Minecraft creators"}</p>
                  </div>
                  <ArrowUpRight size={21} strokeWidth={2.5} aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>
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
          <section
            id="creator-reviews"
            className="creator-section section-space"
            aria-labelledby="creator-title"
          >
            <div className="content-width">
              <div className="creator-heading">
                  <h2 id="creator-title">
                    Creator <span>reviews.</span>
                  </h2>
              </div>
              <div className="creator-grid">
                {creatorReviews.map((review) => (
                  <figure
                    key={review.name}
                    className="creator-review"
                  >
                    <figcaption>
                      <Portrait
                        src={review.avatar}
                        name={review.name}
                        size={52}
                      />
                      <div>
                        <a
                          className="creator-name"
                          href={review.channel}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {review.name}{" "}
                          <ArrowUpRight size={17} strokeWidth={2.5} aria-hidden="true" />
                        </a>
                        <span className="creator-channel">
                          <FaYoutube aria-hidden="true" /> Minecraft creator
                        </span>
                      </div>
                    </figcaption>
                    <blockquote id={`creator-quote-${review.name}`}>
                      “{review.text.length > 240 && expandedCreator !== review.name
                        ? `${review.text.slice(0, review.text.indexOf(". ") >= 0 ? review.text.indexOf(". ") + 1 : review.text.lastIndexOf(" ", 140))} …`
                        : review.text}”
                    </blockquote>
                    {review.text.length > 240 && (
                      <button
                        className="creator-read-more"
                        aria-expanded={expandedCreator === review.name}
                        aria-controls={`creator-quote-${review.name}`}
                        onClick={() => setExpandedCreator(expandedCreator === review.name ? null : review.name)}
                      >
                        {expandedCreator === review.name ? "Show less" : "Read full review"}
                        <ChevronDown size={16} aria-hidden="true" style={{ transform: expandedCreator === review.name ? "rotate(180deg)" : undefined }} />
                      </button>
                    )}
                  </figure>
                ))}
              </div>
            </div>
          </section>
          <section
            id="reviews"
            className="reviews-section content-width section-space"
            aria-labelledby="reviews-title"
          >
            <div className="creator-heading">
                <h2 id="reviews-title">
                  Client <span>reviews.</span>
                </h2>
            </div>
            <div className="creator-grid" id="client-review-list">
              {(showAllReviews ? clientReviews : clientReviews.slice(0, 3)).map(
                (review) => (
                  <figure className="creator-review" key={review.name}>
                    <figcaption>
                      <Portrait
                        src={review.avatar}
                        name={review.name}
                        size={48}
                      />
                      {review.href ? (
                        <a className="creator-name" href={review.href} target="_blank" rel="noreferrer">
                          {review.name}
                          <ArrowUpRight size={17} strokeWidth={2.5} aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="creator-name">{review.name}</span>
                      )}
                    </figcaption>
                    <blockquote>“{review.text}”</blockquote>
                  </figure>
                ),
              )}
            </div>
            <button
              className="client-reviews-toggle"
              onClick={() => setShowAllReviews(!showAllReviews)}
              aria-expanded={showAllReviews}
              aria-controls="client-review-list"
            >
              {showAllReviews
                ? "Show fewer reviews"
                : `Read all ${clientReviews.length} reviews`}
              <ChevronDown
                size={17}
                style={{
                  transform: showAllReviews ? "rotate(180deg)" : undefined,
                }}
              />
            </button>
          </section>
          <section id="skills" className="workbench-section section-space" aria-labelledby="toolkit-title">
            <div className="content-width workbench" style={{ "--tool-color": languageNote.color } as CSSProperties}>
              <div className="workbench-detail" aria-live="polite" aria-atomic="true">
                <LanguageIcon className="workbench-emblem" aria-hidden="true" />
                <div className="workbench-detail-copy">
                  <h2 id="toolkit-title">{skills[activeLanguage]}</h2>
                  <p>{languageNote.detail}</p>
                  <span className="workbench-tools">{languageNote.tools}</span>
                </div>
              </div>
              <LanguageDock active={activeLanguage} onSelect={setActiveLanguage} quiet={quiet} />
              <div className="workbench-frameworks" id="technologies">
                <ul>{technologies.map((tech) => <li key={tech}>{tech}</li>)}</ul>
              </div>
            </div>
          </section>
          <section id="contact" className="contact-section">
            <div className="contact-scene">
              <Image
                src="/minecraft/beach.webp"
                alt=""
                fill
                unoptimized
                sizes="100vw"
              />
            </div>
            <div className="contact-shade" />
            <div className="content-width contact-content">
              <h2>
                Have a project
                <br />
                <span>in mind?</span>
              </h2>
              <div>
                <p>
                  Tell me what you’re building. Let’s talk.
                </p>
                <a
                  href={discord}
                  target="_blank"
                  rel="noreferrer"
                  className="nav-contact contact-discord"
                >
                  <FaDiscord size={26} aria-hidden="true" /> Let’s talk on Discord
                  <ArrowUpRight size={20} strokeWidth={3} aria-hidden="true" />
                </a>
                <button className="copy-discord" onClick={copyDiscord}>
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span aria-live="polite">
                    {copied
                      ? "Profile link copied"
                      : "Copy Discord profile link"}
                  </span>
                </button>
                {copyError && (
                  <p role="status" className="copy-error">
                    Couldn’t copy. Use the Discord button to open my profile.
                  </p>
                )}
              </div>
            </div>
          </section>
        </main>
        <footer className="site-footer">
          <div className="content-width">
          <div className="footer-top">
            <a className="brand" href="#hero">
              literal<span className="brand-dot">.</span>
            </a>
            <div>
              <a href={github} target="_blank" rel="noreferrer">
                <FaGithub size={21} aria-hidden="true" /> GitHub
              </a>
              <a href={discord} target="_blank" rel="noreferrer">
                <FaDiscord size={22} aria-hidden="true" /> Discord
              </a>
              <a
                href="https://ko-fi.com/itarqos5"
                target="_blank"
                rel="noreferrer"
              >
                Ko-fi <ArrowUpRight size={17} strokeWidth={2.5} aria-hidden="true" />
              </a>
              <a href="#hero" aria-label="Back to top">
                <ArrowRight className="back-top" size={20} strokeWidth={2.5} />
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Literal</span>
            <p>
              Hero by{" "}
              <a
                href="https://modrinth.com/shader/complementary-reimagined/gallery"
                target="_blank"
                rel="noreferrer"
              >
                Complementary Shaders
              </a>
              . Other scenery from{" "}
              <a
                href="https://www.minecraft.net/en-us/article/scenes-overworld"
                target="_blank"
                rel="noreferrer"
              >
                Minecraft / Mojang Studios
              </a>
              . Independent portfolio; not affiliated with Mojang or Microsoft.
            </p>
          </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
