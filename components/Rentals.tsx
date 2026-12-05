import Image from "next/image";
import Reveal from "./Reveal";
import { media } from "@/lib/media";
import { rentals } from "@/lib/content";

export default function Rentals() {
  return (
    <section className="section section--paper" id="rentals">
      <div className="wrap">
        <Reveal className="section-head section-head--split">
          <div>
            <span className="eyebrow">The Rental Collection</span>
            <h2 className="h2" style={{ marginTop: 22 }}>
              Everything your guests <em>sit at, under</em> and around.
            </h2>
          </div>
          <p className="lead">
            Rent on its own or pair it with our design services. Delivery, setup and pickup
            throughout Merced and the Central Valley.
          </p>
        </Reveal>

        <div className="rentals">
          {rentals.map((r, i) => (
            <Reveal
              as="article"
              className={`rental${r.wide ? " rental--wide" : ""}`}
              key={r.title}
              delay={(i % 2) * 110}
            >
              <div className="frame">
                <Image
                  src={media(r.key)}
                  alt={`${r.title} available to rent from Piccolinas Party`}
                  fill
                  sizes={r.wide ? "(max-width: 720px) 92vw, 46vw" : "(max-width: 720px) 92vw, (max-width: 1080px) 46vw, 30vw"}
                />
              </div>
              <div className="rental__body">
                <span className="rental__sub">{r.sub}</span>
                <h3 className="rental__title">{r.title}</h3>
                <p className="rental__text">{r.text}</p>
              </div>
            </Reveal>
          ))}

          <Reveal as="article" className="rental rental--note" delay={220}>
            <div>
              <span className="rental__sub" style={{ color: "var(--gold-soft)" }}>
                Also available
              </span>
              <h3 className="rental__title" style={{ marginTop: 10 }}>
                The finishing pieces.
              </h3>
              <ul>
                <li>Commercial beverage coolers</li>
                <li>Table-and-chair packages</li>
                <li>Rentals paired with our décor design</li>
              </ul>
            </div>
            <a href="#contact" className="btn btn--light">
              Check availability <span className="arrow" aria-hidden="true">→</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
