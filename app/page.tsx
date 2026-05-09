import type { Metadata } from "next";
import Image from "next/image";

import { FadeIn } from "@/components/fade-in";

export const metadata: Metadata = {
  title: "Ethiopian coffee, shared slowly",
  description:
    "Discover Kibco Coffee in Axum, where traditional buna ceremony and Ethiopian single-origin brews are served with fresh bakery and warm hospitality.",
  openGraph: {
    title: "Ethiopian coffee, shared slowly",
    description:
      "An Ethiopian coffee house in Axum for buna ceremony, regional brews, and conversations that stay a little longer."
  }
};

const pillars = [
  {
    title: "A Place to Stay",
    text: "No takeaway rush. Sit. Talk. Watch the incense rise. Stay for one round - or all three."
  },
  {
    title: "Coffee with Character",
    text: "Every origin has a voice. Yirgacheffe sings with florals. Jimma hums with wild spice. Find your favorite."
  },
  {
    title: "Welcome to the Table",
    text: "Alone or together. Morning or late afternoon. Our door is open, and your cup is waiting."
  }
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">

      {/* Hero */}
      <section className="grid items-center gap-8 lg:grid-cols-2">
        <FadeIn direction="left">
          <div className="space-y-6">
            <h1 className="text-5xl leading-tight sm:text-6xl">Three rounds. One Jebena</h1>
            <p className="max-w-lg text-lg text-[var(--muted-foreground)]">
              At Kibco Coffee, we brew Ethiopia's finest beans the way they have been for centuries – in a clay Jebena, shared in three sacred rounds, and never rushed.<br />
              <b>Abol</b> – the first round, strong and bold.<br />
              <b>Tona</b> – the second round, softer and smoother.<br />
              <b>Baraka</b> – the third round, blessed and sweet<br />
            </p>
          </div>
        </FadeIn>
        <FadeIn direction="right">
          <div className="grain-overlay aspect-square w-full max-w-[400px] mx-auto overflow-hidden rounded-full border-4 border-amber-600 shadow-2xl shadow-black/10 transition-all duration-500 hover:shadow-amber-600/30 hover:border-amber-500">
            <Image
              src="/images/yosef-futsum-6LLEcQ4C3aY-unsplash.jpg"
              alt="Traditional Ethiopian coffee being served from a jebena pot"
              width={2000}
              height={3500}
              priority
              className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
            />
          </div>
        </FadeIn>
      </section>

      {/* Pillars */}
      <section className="mt-14 grid gap-5 md:grid-cols-3">
        {pillars.map((pillar, i) => (
          <FadeIn key={pillar.title} delay={i * 100} direction="up">
            <article className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm h-full transition-all duration-300 hover:shadow-lg hover:shadow-black/10 hover:-translate-y-1 hover:border-amber-600/40">
              <h2 className="text-2xl">{pillar.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">{pillar.text}</p>
            </article>
          </FadeIn>
        ))}
      </section>

      {/* Our Story */}
      <FadeIn direction="up" className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-[var(--card)] rounded-2xl shadow-md p-12 md:p-12 transition-all duration-300 hover:shadow-xl hover:shadow-black/10">
            <div className="flex flex-col md:flex-row gap-4">

              <div className="md:w-1/2">
                <h2 className="text-3xl font-bold mb-4">Our Story</h2>
                <p className="text-lg font-semibold mb-4">
                  Ethiopia gave coffee to the world. At Kibco Coffee, we bring it home.
                </p>
                <p className="text-[var(--muted-foreground)] mb-4 leading-relaxed">
                  Located near St. Mary's Hospital in Axum, we brew Ethiopia's finest beans two ways –
                  the traditional Jebena ceremony and a modern espresso bar. Both honor the bean.
                  Both welcome you to stay.
                </p>
                <p className="italic text-[var(--muted-foreground)]">
                  Our story is simple: good coffee, shared well, never rushed.
                </p>
              </div>

              <div className="md:w-2/3">
                <div className="group grain-overlay relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                  <Image
                    src="/images/amanuel-kebede-v-NdnkoKEQs-unsplash.jpg"
                    alt="Traditional Jebena pouring Ethiopian coffee"
                    fill
                    sizes="(min-width: 768px) 66vw, 100vw"
                    className="object-cover object-[center_40%] transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>

              <div className="md:w-1/3">
                <div className="group grain-overlay relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                  <Image
                    src="/images/our-story-espresso.png"
                    alt="Espresso shot pouring"
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="text-xs text-center text-[var(--muted-foreground)] mt-2">Modern espresso bar</p>
              </div>

            </div>
          </div>
        </div>
      </FadeIn>

      {/* Testimonial */}
      <FadeIn direction="up">
        <section className="mt-14 rounded-3xl bg-[var(--foreground)] p-8 text-[var(--background)] shadow-xl shadow-black/20 transition-all duration-300 hover:shadow-2xl hover:shadow-black/30 hover:-translate-y-1">
          <p className="text-3xl font-medium italic leading-relaxed">
            "The coffee is consistently excellent, but it&apos;s the calm that keeps me coming back before work."
          </p>
          <p className="mt-4 text-sm uppercase tracking-[0.2em] text-[var(--background)]/75">- Meera S., regular since opening month</p>
        </section>
      </FadeIn>

    </div>
  );
}
