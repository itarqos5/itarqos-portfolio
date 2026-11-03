"use client";
import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import Portrait from "@/components/Portrait";
import { clientReviews } from "@/lib/portfolio-data";

export default function ClientReviews() {
  const [showAllReviews, setShowAllReviews] = useState(false);
  return (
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
  );
}
