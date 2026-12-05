"use client";

import { useEffect, useState } from "react";
import Reveal from "./Reveal";
import { testimonials } from "@/lib/content";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((n) => (n + 1) % testimonials.length), 7000);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section className="section" aria-labelledby="kind-words">
      <div className="wrap">
        <Reveal className="section-head section-head--center" >
          <span className="eyebrow eyebrow--center" id="kind-words">
            Kind Words
          </span>
        </Reveal>
        <div
          className="quotes"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="quotes__mark" aria-hidden="true">
            “
          </div>
          <div className="quotes__stage" aria-live="polite">
            {testimonials.map((t, n) => (
              <figure
                key={t.author}
                className={`quote${n === i ? " quote--active" : ""}`}
                aria-hidden={n !== i}
              >
                <blockquote className="quote__text">{t.quote}</blockquote>
                <figcaption>
                  <div className="quote__author">{t.author}</div>
                  <div className="quote__event">{t.event}</div>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="quotes__dots">
            {testimonials.map((t, n) => (
              <button
                key={t.author}
                className="quotes__dot"
                aria-label={`Show review from ${t.author}`}
                aria-current={n === i}
                onClick={() => setI(n)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
