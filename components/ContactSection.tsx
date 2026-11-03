"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { FaDiscord } from "react-icons/fa6";
import { discord } from "@/lib/portfolio-data";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    return () => {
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
    <section id="contact" className="contact-section">
      <div className="contact-scene">
        <Image
          src="/minecraft/beach.webp"
          alt=""
          fill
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
  );
}
