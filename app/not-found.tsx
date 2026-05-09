import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page doesn't exist — but your coffee is waiting at Kibco Coffee in Axum."
};

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-5xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">

      <div className="grain-overlay mb-8 h-40 w-40 overflow-hidden rounded-full border-4 border-amber-600 shadow-xl shadow-black/10">
        <Image
          src="/images/black-coffee.png"
          alt="A cup of Kibco Coffee"
          width={400}
          height={400}
          className="h-full w-full object-cover"
        />
      </div>

      <p className="text-sm uppercase tracking-[0.2em] text-[var(--muted-foreground)]">404 — Page not found</p>
      <h1 className="mt-4 text-5xl sm:text-6xl">Wrong turn.</h1>
      <p className="mt-4 max-w-md text-lg text-[var(--muted-foreground)]">
        This page doesn't exist — but your coffee is waiting. Head back and we'll pour you a fresh cup.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-2xl bg-[var(--accent)] px-6 py-3 text-sm font-medium text-[var(--accent-foreground)] shadow-sm transition hover:brightness-95"
        >
          Back to home
        </Link>
        <Link
          href="/menu"
          className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-6 py-3 text-sm font-medium text-[var(--foreground)] transition hover:bg-[var(--secondary)]"
        >
          See our menu
        </Link>
      </div>

    </div>
  );
}
