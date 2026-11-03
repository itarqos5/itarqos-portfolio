import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FaDiscord, FaGithub } from "react-icons/fa6";
import { discord, github } from "@/lib/portfolio-data";

export default function SiteFooter() {
  return (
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
  );
}
