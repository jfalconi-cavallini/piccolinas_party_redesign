"use client";

import { useEffect, useState } from "react";
import { nav } from "@/lib/content";

export function Wordmark() {
  return (
    <span className="wordmark">
      <span className="wordmark__name">Piccolinas</span>
      <span className="wordmark__sub">Party · Decoration &amp; Rental</span>
    </span>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);
  const all = [...nav.left, ...nav.right];

  return (
    <>
      <header className={`nav${scrolled || open ? " nav--scrolled" : ""}`}>
        <div className="wrap nav__inner">
          <ul className="nav__links">
            {nav.left.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
          <span className="nav__spacer" aria-hidden="true" />

          <a href="#top" aria-label="Piccolinas Party, back to top" onClick={close}>
            <Wordmark />
          </a>

          <ul className="nav__links nav__links--right">
            {nav.right.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
            <li>
              <a href="#contact" className="btn btn--solid">
                Inquire
              </a>
            </li>
          </ul>

          <button
            className="nav__toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu${open ? " mobile-menu--open" : ""}`}
        aria-hidden={!open}
      >
        <ul>
          {all.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={close} tabIndex={open ? 0 : -1}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mobile-menu__foot">
          <a href="#contact" className="btn btn--solid" onClick={close} tabIndex={open ? 0 : -1}>
            Begin your inquiry
          </a>
          <span>Merced, California · Since 2005</span>
        </div>
      </div>
    </>
  );
}
