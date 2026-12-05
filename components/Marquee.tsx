import { marquee } from "@/lib/content";

function Sparkle() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 0c.6 4.6 3.4 7.4 8 8-4.6.6-7.4 3.4-8 8-.6-4.6-3.4-7.4-8-8 4.6-.6 7.4-3.4 8-8z" fill="currentColor" />
    </svg>
  );
}

export default function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="marquee" aria-label={marquee.join(", ")}>
      <div className="marquee__track" aria-hidden="true">
        {items.map((m, i) => (
          <span className="marquee__item" key={i}>
            {m}
            <Sparkle />
          </span>
        ))}
      </div>
    </div>
  );
}
