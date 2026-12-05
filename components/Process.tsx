import Reveal from "./Reveal";
import { process } from "@/lib/content";

export default function Process() {
  return (
    <section className="section section--blush" aria-labelledby="process-title">
      <div className="wrap">
        <Reveal className="section-head section-head--split">
          <div>
            <span className="eyebrow">How It Works</span>
            <h2 className="h2" id="process-title" style={{ marginTop: 22 }}>
              From first call to <em>last dance.</em>
            </h2>
          </div>
          <p className="lead">
            One team handles your design, décor and rentals, so nothing gets lost between
            vendors and you get to simply enjoy the day.
          </p>
        </Reveal>

        <ol className="process">
          {process.map((p, i) => (
            <Reveal as="li" className="process__step" key={p.title} delay={i * 100}>
              <div className="process__num">{String(i + 1).padStart(2, "0")}</div>
              <h3 className="process__title">{p.title}</h3>
              <p className="process__text">{p.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
