import Image from "next/image";
import Reveal from "./Reveal";
import { media } from "@/lib/media";
import { timeline } from "@/lib/content";

export default function Story() {
  return (
    <section className="section" id="story">
      <div className="wrap">
        <div className="story__grid">
          <Reveal className="story__media">
            <div className="frame frame--arch">
              <Image
                src={media("atelier")}
                alt="Hands arranging white and blush roses in a gold vase"
                fill
                sizes="(max-width: 1080px) 90vw, 520px"
              />
            </div>
            <div className="story__caption">
              <strong>Made by hand, in Merced.</strong>
              <span>Est. 2005</span>
            </div>
          </Reveal>

          <Reveal className="story__body" delay={120}>
            <span className="eyebrow">Our Story</span>
            <h2 className="h2" style={{ marginTop: 22 }}>
              Two decades of <em>beautiful</em> details.
            </h2>
            <p className="lead">
              Piccolinas Party Decoration &amp; Rental was born from a deep love of celebration
              and a simple belief: the details are everything.
            </p>
            <p style={{ color: "var(--ink-soft)", marginTop: 18 }}>
              Every event we design is built around the people at its center. We listen first,
              then shape drapery, florals, lighting and rentals into a room that feels like
              you. Our work spans weddings, quinceañeras, milestone birthdays, graduations,
              baby showers, corporate galas and university events across the Central Valley.
            </p>
            <blockquote className="pullquote">
              “Every deadline. Every detail. Every time.”
            </blockquote>
          </Reveal>
        </div>

        <ol className="timeline" aria-label="Our history">
          {timeline.map((t, i) => (
            <Reveal as="li" className="timeline__item" key={t.year} delay={i * 90}>
              <div className="timeline__dot" aria-hidden="true" />
              <div className="timeline__year">{t.year}</div>
              <div className="timeline__label">{t.label}</div>
              <p className="timeline__detail">{t.detail}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
