import Image from "next/image";
import { media } from "@/lib/media";

const stats = [
  { num: "2005", label: "Founded in Merced" },
  { num: "500+", label: "Events created" },
  { num: "20+", label: "Years of design" },
  { num: "100%", label: "Deadlines met" },
];

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="hero__grid">
          <div>
            <span className="eyebrow hero__fade">Event Design &amp; Rentals · Merced, California</span>
            <h1 className="display hero__title">
              <span className="line">
                <span>Where every</span>
              </span>
              <span className="line">
                <span>
                  <em>dream</em> blooms.
                </span>
              </span>
            </h1>
            <p className="lead hero__fade">
              For twenty years we have turned ballrooms, backyards and banquet halls into
              weddings, quinceañeras and celebrations people talk about for years. Design,
              décor and rentals, all from one devoted studio.
            </p>
            <div className="hero__actions hero__fade">
              <a href="#contact" className="btn btn--solid">
                Plan your event <span className="arrow" aria-hidden="true">→</span>
              </a>
              <a href="#portfolio" className="btn btn--ghost">
                View our work
              </a>
            </div>
          </div>

          <div className="hero__media">
            <div className="frame frame--arch hero__main">
              <Image
                src={media("hero")}
                alt="A reception hall styled with ivory linens, gold candelabras and white and blush roses"
                fill
                priority
                sizes="(max-width: 1080px) 90vw, 560px"
              />
            </div>
            <div className="frame hero__inset">
              <Image
                src={media("centerpiece")}
                alt="Close-up of a gold candelabra centerpiece with cascading roses"
                fill
                sizes="220px"
              />
            </div>
            <div className="hero__badge" aria-hidden="true">
              <svg viewBox="0 0 100 100">
                <defs>
                  <path id="badge-circle" d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
                </defs>
                <text>
                  <textPath href="#badge-circle" startOffset="0" textLength="248" lengthAdjust="spacing">
                    Since 2005 · Merced, California ·
                  </textPath>
                </text>
              </svg>
              <Image src="/images/brand/butterfly.svg" alt="" width={60} height={60} />
            </div>
          </div>
        </div>

        <dl className="stats">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <dt className="stat__num">{s.num}</dt>
              <dd className="stat__label">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
