import type { Metadata } from "next";
import Image from "next/image";

import { FadeIn } from "@/components/fade-in";

export const metadata: Metadata = {
  title: "About",
  description:
    "Read Kibco Coffee's story in Axum, where Ethiopia's coffee heritage lives through buna ceremony, regional beans, and everyday community.",
  openGraph: {
    title: "About Kibco Coffee",
    description: "An Axum story rooted in Ethiopia's coffee heritage, care, and community."
  }
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <FadeIn direction="up">
        <h1 className="text-5xl sm:text-6xl">About Kibco Coffee</h1>
      </FadeIn>

      <FadeIn direction="up" delay={100}>
        <section className="mt-10 grid gap-6 rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 sm:grid-cols-2 transition-all duration-300 hover:shadow-lg hover:shadow-black/10 hover:border-amber-600/40">
          <div>
            <h2 className="text-3xl">No garage. No borrowed stories.</h2>
            <p className="mt-4 leading-relaxed text-[var(--muted-foreground)]">
              Coffee was born in Ethiopia. In Axum, we keep that legacy alive.
              At Kibco Coffee near St. Mary's Hospital, we brew the traditional way – a clay Jebena,
              incense, popcorn, and three unhurried rounds. Just Ethiopia's coffee heritage, shared warmly.
            </p>
            <p className="mt-4 leading-relaxed text-[var(--muted-foreground)]">
              Our beans come from Yirgacheffe, Sidamo, Jimma, Harrar, and Limu. Our espresso bar serves
              macchiato, cappuccino, and more. But more than coffee, we serve community.
            </p>
            <p className="mt-4 leading-relaxed text-[var(--muted-foreground)]">
              Come alone or bring friends. Stay for one round or all three. Our door is open every day
              near St. Mary's Hospital. You are never just a customer here – you are family.
            </p>
            <p className="mt-6 text-center text-lg font-semibold text-amber-700">
              ጥዕና ይሃበለና / ጤና ይስጥልኝ
            </p>
            <p className="text-center text-sm text-[var(--muted-foreground)]">
              T'iena yihabelna / Tena yistilign – May it give us health
            </p>
          </div>
          <div className="group grain-overlay overflow-hidden rounded-2xl">
            <Image
              src="/images/zeynep-s-sJGiivhaYd0-unsplash.jpg"
              alt="Kibco barista team working behind espresso bar"
              width={1200}
              height={900}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </section>
      </FadeIn>

      <section className="mt-10 grid gap-5 md:grid-cols-3">
        {[
          {
            title: "Ceremony first",
            text: "Incense rises. Popcorn is shared. The Jebena bubbles slowly. Three rounds – Abol, Tona, Baraka – served unhurried, the way it has been for generations."
          },
          {
            title: "Community always",
            text: "Our table has no rush and no strangers. Whether you come alone or with friends, you leave as family. Conversation flows as freely as the coffee."
          },
          {
            title: "Ethiopia proud",
            text: "Our beans come from Yirgacheffe, Sidamo, Jimma, Harrar, and Limu. Every cup honors the land that gave coffee to the world."
          }
        ].map((card, i) => (
          <FadeIn key={card.title} direction="up" delay={i * 100}>
            <article className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 h-full transition-all duration-300 hover:shadow-lg hover:shadow-black/10 hover:-translate-y-1 hover:border-amber-600/40">
              <h2 className="text-2xl">{card.title}</h2>
              <p className="mt-3 text-sm text-[var(--muted-foreground)]">{card.text}</p>
            </article>
          </FadeIn>
        ))}
      </section>

      <FadeIn direction="up" delay={100}>
        <section className="mt-10 rounded-3xl bg-[var(--foreground)] p-8 text-[var(--background)] transition-all duration-300 hover:shadow-xl hover:shadow-black/30 hover:-translate-y-1">
          <h2 className="text-3xl">Team philosophy</h2>
          <p className="mt-4 leading-relaxed text-[var(--background)]/80">
            Great coffee should never feel intimidating. Our team is trained to explain flavor clearly, suggest what suits your day, and make everyone feel at home - from the first pour to the last crumb.
          </p>
        </section>
      </FadeIn>
    </div>
  );
}
