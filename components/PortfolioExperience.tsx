"use client";
import { useRef } from "react";
import { MotionConfig, useReducedMotion } from "framer-motion";
import ClickSpark from "@/components/bits/ClickSpark";
import useSpotlight from "@/components/bits/useSpotlight";
import AboutSection from "@/components/AboutSection";
import ClientReviews from "@/components/ClientReviews";
import ContactSection from "@/components/ContactSection";
import CreatorReviews from "@/components/CreatorReviews";
import HeroSection from "@/components/HeroSection";
import PluginShowcase from "@/components/PluginShowcase";
import ProjectsSection from "@/components/ProjectsSection";
import ServersSection from "@/components/ServersSection";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import ToolkitSection from "@/components/ToolkitSection";

export default function PortfolioExperience() {
  const quiet = !!useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  useSpotlight();
  return (
    <MotionConfig reducedMotion={quiet ? "always" : "user"}>
      <div className={`site-shell${quiet ? " motion-paused" : ""}`}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader heroRef={heroRef} quiet={quiet} />
        <main id="main">
          <HeroSection heroRef={heroRef} quiet={quiet} />
          <AboutSection />
          <ProjectsSection />
          <PluginShowcase />
          <ServersSection />
          <CreatorReviews />
          <ClientReviews />
          <ToolkitSection quiet={quiet} />
          <ContactSection />
        </main>
        <SiteFooter />
        <ClickSpark />
      </div>
    </MotionConfig>
  );
}
