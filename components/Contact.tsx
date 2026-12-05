"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import Reveal from "./Reveal";
import { eventTypes } from "@/lib/content";

const EMAILJS_SERVICE = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "service_06jkroi";
const EMAILJS_TEMPLATE = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "template_3fioo6o";
const EMAILJS_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "rxwVzihhHWK9JLH-l";

const empty = { name: "", email: "", phone: "", eventType: "", date: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const update = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.send(EMAILJS_SERVICE, EMAILJS_TEMPLATE, { ...form }, EMAILJS_KEY);
      setStatus("sent");
      setForm(empty);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="section" id="contact">
      <div className="wrap contact__grid">
        <Reveal>
          <span className="eyebrow">Inquire</span>
          <h2 className="h2" style={{ marginTop: 22 }}>
            Tell us about your <em>celebration.</em>
          </h2>
          <p className="lead" style={{ marginTop: 24 }}>
            Share a few details and we will get back to you to talk through your vision,
            availability and next steps.
          </p>
          <dl className="contact__details">
            <div className="contact__detail">
              <dt>Studio</dt>
              <dd>Merced, California</dd>
            </div>
            <div className="contact__detail">
              <dt>Service area</dt>
              <dd>Central Valley &amp; beyond</dd>
            </div>
            <div className="contact__detail">
              <dt>Specialties</dt>
              <dd>Weddings · Quinceañeras · Celebrations · Rentals</dd>
            </div>
            <div className="contact__detail">
              <dt>Shop pickup</dt>
              <dd>Centerpieces, foam cutouts &amp; piñatas, picked up in Merced</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={120}>
          {status === "sent" ? (
            <div className="form form__success" role="status">
              <span className="eyebrow eyebrow--center">Thank you</span>
              <h3 className="h3">Your inquiry is on its way.</h3>
              <p className="lead" style={{ margin: "0 auto" }}>
                We will be in touch shortly to start planning something beautiful.
              </p>
              <button className="btn btn--ghost" onClick={() => setStatus("idle")} style={{ marginTop: 10 }}>
                Send another
              </button>
            </div>
          ) : (
            <form className="form" onSubmit={submit}>
              <div className="form__row">
                <div className="field">
                  <label htmlFor="name">Your name</label>
                  <input id="name" name="name" required autoComplete="name" value={form.name} onChange={update} />
                </div>
                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" required autoComplete="email" value={form.email} onChange={update} />
                </div>
              </div>
              <div className="form__row">
                <div className="field">
                  <label htmlFor="phone">Phone</label>
                  <input id="phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={update} />
                </div>
                <div className="field">
                  <label htmlFor="date">Event date</label>
                  <input id="date" name="date" type="date" value={form.date} onChange={update} />
                </div>
              </div>
              <div className="field">
                <label htmlFor="eventType">Type of event</label>
                <select id="eventType" name="eventType" required value={form.eventType} onChange={update}>
                  <option value="" disabled>
                    Choose one
                  </option>
                  {eventTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="message">Tell us about it</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Venue, guest count, colors, anything you are dreaming of…"
                  value={form.message}
                  onChange={update}
                />
              </div>
              {status === "error" && (
                <p className="form__error" role="alert">
                  Something went wrong sending your message. Please try again in a moment.
                </p>
              )}
              <div className="form__foot">
                <p className="form__small">We usually reply within one to two business days.</p>
                <button type="submit" className="btn btn--solid" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : "Send inquiry"}
                  {status !== "sending" && <span className="arrow" aria-hidden="true">→</span>}
                </button>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
