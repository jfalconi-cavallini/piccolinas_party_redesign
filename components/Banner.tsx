import Image from "next/image";
import Reveal from "./Reveal";
import { media } from "@/lib/media";

export default function Banner() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="cta__bg">
        <Image
          src={media("banner")}
          alt=""
          fill
          sizes="100vw"
        />
      </div>
      <Reveal className="cta__content">
        <span className="eyebrow eyebrow--center">Now Booking</span>
        <h2 className="cta__title" id="cta-title">
          Let&rsquo;s create something <em>unforgettable.</em>
        </h2>
        <a href="#contact" className="btn btn--light">
          Begin your inquiry <span className="arrow" aria-hidden="true">→</span>
        </a>
      </Reveal>
    </section>
  );
}
