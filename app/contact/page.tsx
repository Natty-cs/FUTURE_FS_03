import type { Metadata } from "next";

import { ContactForm } from "@/components/contact-form";
import { FadeIn } from "@/components/fade-in";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Kibco Coffee for table reservations, buna ceremony bookings, and wholesale Ethiopian beans. Visit us in Axum or reach us by phone, WhatsApp, or email.",
  openGraph: {
    title: "Contact Kibco Coffee",
    description: "Reach us for reservations, ceremony bookings, wholesale inquiries, and cafe updates."
  }
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <FadeIn direction="up">
        <h1 className="text-5xl sm:text-6xl">Contact</h1>
        <p className="mt-4 max-w-2xl text-[var(--muted-foreground)]">
          Need a table, a buna ceremony booking, or Ethiopian coffee for your office? Send us a note and we will get back soon.
        </p>
      </FadeIn>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <FadeIn direction="left" delay={100}>
          <div className="space-y-6 rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-[var(--muted-foreground)]">Address</p>
              <p className="mt-2 text-lg">{site.address}</p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-[var(--muted-foreground)]">Hours</p>
              <p className="mt-2">{site.hours[0]}</p>
              <p>{site.hours[1]}</p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-[var(--muted-foreground)]">Call / WhatsApp</p>
              <a href={site.phoneHref} className="mt-2 block text-lg hover:underline">{site.phoneDisplay}</a>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-[var(--muted-foreground)]">Email</p>
              <a href={`mailto:${site.email}`} className="mt-2 block text-lg hover:underline">{site.email}</a>
            </div>
            <div className="overflow-hidden rounded-2xl border border-[var(--border)]">
              <iframe
                title="Kibco Coffee location map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=38.7134%2C14.1111%2C38.7334%2C14.1311&layer=mapnik&marker=14.1211%2C38.7234"
                className="h-72 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </FadeIn>

        <FadeIn direction="right" delay={100}>
          <ContactForm />
        </FadeIn>
      </div>
    </div>
  );
}
