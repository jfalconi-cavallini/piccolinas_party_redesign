import Image from "next/image";
import Reveal from "./Reveal";
import { media } from "@/lib/media";
import { featuredServices, services } from "@/lib/content";

type Svc = (typeof services)[number];

function src(s: Svc) {
  return "key" in s.image ? media(s.image.key) : s.image.src;
}

function Card({ s, n, sizes }: { s: Svc; n: number; sizes: string }) {
  return (
    <a href="#contact" className="svc" aria-label={`${s.title}: inquire`}>
      <div className="frame frame--soft">
        <Image src={src(s)} alt={`${s.title} styled by Piccolinas Party`} fill sizes={sizes} />
      </div>
      <div className="svc__meta">
        <div>
          <h3 className="svc__title">{s.title}</h3>
          <div className="svc__sub">{s.sub}</div>
        </div>
        <span className="svc__num">{String(n).padStart(2, "0")}</span>
      </div>
      <p className="svc__desc">{s.desc}</p>
    </a>
  );
}

export default function Services() {
  return (
    <section className="section section--paper" id="services">
      <div className="wrap">
        <Reveal className="section-head section-head--split">
          <div>
            <span className="eyebrow">What We Design</span>
            <h2 className="h2" style={{ marginTop: 22 }}>
              Celebrations, <em>composed</em> with care.
            </h2>
          </div>
          <p className="lead">
            Whether it is two hundred guests in a grand hall or an intimate backyard dinner, we
            design the whole picture: backdrops, florals, linens, lighting and every finishing
            touch.
          </p>
        </Reveal>

        <div className="services__feature">
          {featuredServices.map((s, i) => (
            <Reveal key={s.title} delay={i * 120}>
              <Card s={s} n={i + 1} sizes="(max-width: 720px) 92vw, 46vw" />
            </Reveal>
          ))}
        </div>

        <div className="services__grid">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 110}>
              <Card s={s} n={i + 3} sizes="(max-width: 720px) 92vw, (max-width: 1080px) 46vw, 30vw" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
