"use client";
import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { FaYoutube } from "react-icons/fa6";
import Portrait from "@/components/Portrait";
import { creatorReviews } from "@/lib/portfolio-data";

export default function CreatorReviews() {
  const [expandedCreator, setExpandedCreator] = useState<string | null>(null);
  return (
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
  );
}
