"use client";

import { useState } from "react";
import Image from "next/image";
import Reveal from "./Reveal";
import { shop, type ShopProduct } from "@/lib/content";

const tabs = [
  {
    id: "decorations",
    label: "Centerpieces",
    custom: "Any palette, any height, any theme. Tell us your colors and we will design it.",
  },
  {
    id: "foamcutouts",
    label: "Foam Cutouts",
    custom: "Names, numbers, monograms and characters, cut and finished to order.",
  },
  {
    id: "pinatas",
    label: "Piñatas",
    custom: "Characters, logos, portraits or giant numbers, handmade in any size.",
  },
] as const;

type TabId = (typeof tabs)[number]["id"];

interface Props {
  supabaseItems?: Partial<Record<TabId, ShopProduct[]>>;
}

export default function Shop({ supabaseItems }: Props) {
  const [tab, setTab] = useState<TabId>("decorations");
  const fromAdmin = supabaseItems?.[tab];
  const items = fromAdmin && fromAdmin.length > 0 ? fromAdmin : shop[tab];
  const current = tabs.find((t) => t.id === tab)!;

  return (
    <section className="section section--paper" id="shop">
      <div className="wrap">
        <Reveal className="section-head section-head--center">
          <span className="eyebrow eyebrow--center">The Shop</span>
          <h2 className="h2">
            Handmade pieces, <em>ready to take home.</em>
          </h2>
          <p className="lead">
            Centerpieces, custom foam cutouts and artisan piñatas, made to order and available
            for pickup in Merced. Pricing on inquiry.
          </p>
          <div className="tabs" role="tablist" aria-label="Shop categories" style={{ marginTop: 18 }}>
            {tabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={tab === t.id}
                aria-controls="shop-panel"
                className="tab"
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="shop__grid" id="shop-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
          {items.map((p, i) => (
            <a href="#contact" className="product" key={tab + p.name + i}>
              <div className="frame frame--soft">
                {p.tag && <span className="product__tag">{p.tag}</span>}
                <Image
                  src={p.src}
                  alt={p.name}
                  fill
                  sizes="(max-width: 720px) 46vw, (max-width: 1080px) 30vw, 23vw"
                />
              </div>
              <div className="product__row">
                <span className="product__name">{p.name}</span>
                <span className="product__cta">Inquire →</span>
              </div>
            </a>
          ))}

          <a href="#contact" className="product product--custom">
            <div className="product__customBox">
              <span className="eyebrow" style={{ color: "var(--gold-soft)" }}>
                Made to order
              </span>
              <span className="product__customTitle">
                Design your <em>own.</em>
              </span>
              <span className="product__customText">{current.custom}</span>
            </div>
            <div className="product__row">
              <span className="product__name">Custom {current.label.replace(/s$/, "")}</span>
              <span className="product__cta">Inquire →</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
