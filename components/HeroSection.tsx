"use client";
import type { RefObject } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { FaDiscord } from "react-icons/fa6";
import CountUp from "@/components/bits/CountUp";
import RotatingText from "@/components/bits/RotatingText";
import { discord, stats } from "@/lib/portfolio-data";

export default function HeroSection({
  heroRef,
  quiet,
}: {
  heroRef: RefObject<HTMLElement | null>;
  quiet: boolean;
}) {
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1.035, 1.16]);
  return (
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
          Backend, web &amp; Minecraft developer.
        </p>
        <p className="hero-description">
          I build{" "}
          <RotatingText
            texts={["backend systems", "websites", "Minecraft mods", "plugins", "Discord bots"]}
            quiet={quiet}
          />
          .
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
        <dl className="hero-stats">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dd>
                <CountUp to={stat.value} decimals={stat.decimals} quiet={quiet} />
                {stat.suffix}
              </dd>
              <dt>{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
