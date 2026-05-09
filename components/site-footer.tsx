import Link from "next/link";
import { Instagram, Facebook, MapPinned } from "lucide-react";

import { navLinks, site } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-[var(--border)] bg-[var(--card)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-3 sm:px-6">
        <div>
          <p className="text-xl font-semibold">Kibco Coffee</p>
          <p className="mt-3 text-sm text-[var(--muted-foreground)]">{site.address}</p>
          <p className="mt-2 text-sm text-[var(--muted-foreground)]">{site.hours[0]}</p>
          <p className="text-sm text-[var(--muted-foreground)]">{site.hours[1]}</p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">Quick links</p>
          <div className="mt-3 grid gap-2">
            {navLinks.map((item) => (
              <Link key={item.href} href={item.href} prefetch className="text-sm hover:underline">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">Find us</p>
          <div className="mt-3 flex gap-3">
            <a href={site.instagramHref} target="_blank" rel="noreferrer" aria-label="Instagram" className="rounded-xl border border-[var(--border)] p-2 hover:bg-[var(--secondary)]"><Instagram size={18} /></a>
            <a href={site.facebookHref} target="_blank" rel="noreferrer" aria-label="Facebook" className="rounded-xl border border-[var(--border)] p-2 hover:bg-[var(--secondary)]"><Facebook size={18} /></a>
            <a href="https://www.openstreetmap.org/?mlat=14.1211&mlon=38.7234#map=16/14.1211/38.7234" target="_blank" rel="noreferrer" aria-label="Open map" className="rounded-xl border border-[var(--border)] p-2 hover:bg-[var(--secondary)]"><MapPinned size={18} /></a>
          </div>
          <p className="mt-4 text-sm text-[var(--muted-foreground)]">{site.email}</p>
        </div>
      </div>
      <div className="border-t border-[var(--border)] px-4 py-4 sm:px-6">
        <p className="text-center text-xs text-[var(--muted-foreground)]">
          © {new Date().getFullYear()} Kibco Coffee · Axum, Tigray, Ethiopia · All rights reserved
        </p>
      </div>
    </footer>
  );
}
