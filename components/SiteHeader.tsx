"use client";
import { useEffect, useRef, useState, type RefObject } from "react";
import Image from "next/image";
import { animate, onScroll } from "animejs";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  FolderOpen,
  Menu,
  MessageSquare,
  Wrench,
  X,
} from "lucide-react";
import { FaDiscord, FaGithub } from "react-icons/fa6";
import { discord, github } from "@/lib/portfolio-data";

const navigation = [
  { label: "Work", id: "projects", icon: FolderOpen },
  { label: "Experience", id: "servers", icon: BriefcaseBusiness },
  { label: "Reviews", id: "creator-reviews", icon: MessageSquare },
  { label: "Toolkit", id: "skills", icon: Wrench },
];

export default function SiteHeader({
  heroRef,
  quiet,
}: {
  heroRef: RefObject<HTMLElement | null>;
  quiet: boolean;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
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
  }, [heroRef, quiet]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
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
  );
}
