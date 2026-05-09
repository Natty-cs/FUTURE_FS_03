import type { Metadata } from "next";
import Image from "next/image";

import { FadeIn } from "@/components/fade-in";
import { menuSections } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore Kibco Coffee's menu with Ethiopian buna ceremony, regional single-origin brews, espresso favorites, and bakery classics priced in ETB.",
  openGraph: {
    title: "Kibco Coffee Menu",
    description: "Buna ceremony, Ethiopian regional brews, espresso favorites, and fresh bakery."
  }
};

// Icon and image per section
const sectionMeta: Record<string, { icon: string; image: string; imageAlt: string; description: string }> = {
  "Ethiopian Coffee Ceremony (Buna)": {
    icon: "🫖",
    image: "/images/yosef-futsum-6LLEcQ4C3aY-unsplash.jpg",
    imageAlt: "Traditional Ethiopian jebena coffee ceremony",
    description: "Three sacred rounds — Abol, Tona, Baraka — brewed in a clay Jebena with incense and popcorn. Never rushed."
  },
  "Espresso Bar": {
    icon: "☕",
    image: "/images/cappuccino-white.png",
    imageAlt: "Cappuccino in a white cup",
    description: "Classic espresso drinks made with Ethiopian single-origin beans. Bold, balanced, and beautifully pulled."
  },
  "Brew Bar - Single Origin": {
    icon: "🌿",
    image: "/images/portafilter-trio.png",
    imageAlt: "Three portafilters with ground coffee",
    description: "Each region has its own voice. V60, Chemex, pour-over, and cold brew — brewed to order, one cup at a time."
  },
  "Bakery": {
    icon: "🍞",
    image: "/images/bakery.jpg",
    imageAlt: "Freshly baked Ethiopian bread with sesame seeds",
    description: "Traditional Ethiopian breads and pastries, baked fresh daily. The perfect companion to your cup."
  }
};

export default function MenuPage() {
  const [bunaCeremony, ...otherSections] = menuSections;
  const bunaMeta = sectionMeta[bunaCeremony.title];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">

      {/* Header */}
      <FadeIn direction="up">
        <h1 className="text-5xl sm:text-6xl">Menu</h1>
        <p className="mt-4 max-w-2xl text-[var(--muted-foreground)]">
          Prices are listed in Ethiopian Birr (ETB). From the full buna ceremony to single-origin brew bar pours, each cup is prepared slowly and served warm.
        </p>
      </FadeIn>

      {/* Buna Ceremony — featured full-width card */}
      <FadeIn direction="up" delay={100} className="mt-10">
        <section className="group overflow-hidden rounded-3xl border-2 border-amber-600/40 bg-[var(--foreground)] text-[var(--background)] shadow-2xl shadow-amber-900/10 transition-all duration-500 hover:shadow-amber-600/20 hover:-translate-y-2">
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-10">
              <p className="text-xs uppercase tracking-[0.3em] font-bold text-amber-500">Signature</p>
              <h2 className="mt-2 text-4xl">{bunaMeta.icon} {bunaCeremony.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--background)]/75">{bunaMeta.description}</p>
              <ul className="mt-6 space-y-4">
                {bunaCeremony.items.map(([item, price]) => (
                  <li key={item} className="flex items-end gap-2 text-sm">
                    <span className="text-[var(--background)]/90">{item}</span>
                    <span className="mb-1 flex-1 border-b border-dotted border-[var(--background)]/20" />
                    <span className="font-semibold text-amber-400">{price}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grain-overlay relative min-h-[200px] overflow-hidden">
              <Image
                src={bunaMeta.image}
                alt={bunaMeta.imageAlt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Other sections — 2 column grid */}
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {otherSections.map((section, i) => {
          const meta = sectionMeta[section.title];
          return (
            <FadeIn key={section.title} direction="up" delay={i * 100}>
              <section className="group overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] shadow-sm h-full transition-all duration-300 hover:shadow-xl hover:shadow-black/10 hover:-translate-y-1 hover:border-amber-600/40">
                {/* Section image */}
                <div className="grain-overlay relative h-28 w-full overflow-hidden">
                  <Image
                    src={meta.image}
                    alt={meta.imageAlt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Overlay with title */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent transition-opacity duration-300 group-hover:from-black/80" />
                  <div className="absolute bottom-0 left-0 p-4">
                    <h2 className="text-2xl text-white transition-transform duration-300 group-hover:translate-x-1">{meta.icon} {section.title}</h2>
                  </div>
                </div>
                {/* Description + items */}
                <div className="p-6">
                  <p className="text-xs leading-relaxed text-[var(--muted-foreground)] mb-5">{meta.description}</p>
                  <ul className="space-y-4">
                    {section.items.map(([item, price]) => (
                      <li key={item} className="flex items-end gap-2 text-sm">
                        <span>{item}</span>
                        <span className="mb-1 flex-1 border-b border-dotted border-[var(--border)]" />
                        <span className="font-semibold">{price}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            </FadeIn>
          );
        })}
      </div>

      {/* Bottom note */}
      <FadeIn direction="up" delay={100}>
        <p className="mt-10 text-center text-sm text-[var(--muted-foreground)]">
          All prices in Ethiopian Birr (ETB) · Menu subject to seasonal availability · Ask our team about daily specials
        </p>
      </FadeIn>

    </div>
  );
}
