"use client";
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { animate, spring, utils } from "animejs";
import { FaJava } from "react-icons/fa6";
import { SiRust, SiTypescript, SiPython, SiJavascript, SiCplusplus, SiGo } from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";
import { skills, technologies } from "@/lib/portfolio-data";

const skillIcons = [
  SiJavascript,
  SiTypescript,
  SiPython,
  SiGo,
  SiRust,
  FaJava,
  TbBrandCSharp,
  SiCplusplus,
];
const languageNotes = [
  { color: "#f2d66b", title: "The interactive side.", detail: "JavaScript for the web, with React, Express, and Svelte.", tools: "React · Express · Svelte" },
  { color: "#7bbcf5", title: "A little more structure.", detail: "TypeScript and Next.js are my go-to for front ends, from server websites to dashboards.", tools: "Next.js · React · TypeScript" },
  { color: "#99c9a7", title: "Small scripts. Useful services.", detail: "Python for scripts and backend services, with Django, FastAPI, and Flask.", tools: "Django · FastAPI · Flask" },
  { color: "#7fd3e0", title: "Backends that stay up.", detail: "Go is what I reach for on backend services: APIs, leaderboards and the systems behind Discord bots.", tools: "APIs · Services · Bots" },
  { color: "#eba88a", title: "Closer to the metal.", detail: "Rust for backends and anything performance-critical. I wrote Rustwire-MC and worked on Horizon’s rendering, LOD and particles.", tools: "Rustwire-MC · Horizon" },
  { color: "#e8b47a", title: "Behind the blocks.", detail: "Minecraft plugins and networking with Netty. Java is behind my plugin work and Vector.", tools: "Java 21 · Netty 4" },
  { color: "#c2a5ee", title: "Another tool for the job.", detail: "C# is part of my language toolkit, alongside Java and C++.", tools: "C# · Application development" },
  { color: "#91b9e8", title: "Down to the details.", detail: "C++ is where Falcon lives: a Minecraft: Java Edition client rebuilt from scratch, with its terrain, renderer and LOD system written by hand.", tools: "Falcon · C++20 · OpenGL" },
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

export default function ToolkitSection({ quiet }: { quiet: boolean }) {
  const [activeLanguage, setActiveLanguage] = useState(4);
  const LanguageIcon = skillIcons[activeLanguage];
  const languageNote = languageNotes[activeLanguage];
  return (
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
  );
}
