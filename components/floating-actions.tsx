import { MessageCircle, PhoneCall } from "lucide-react";

import { site } from "@/lib/site-data";

export function FloatingActions() {
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-3">
      <a
        href={site.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="inline-flex items-center gap-2 rounded-2xl bg-[#25d366] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-black/20 transition hover:translate-y-[-1px]"
      >
        <MessageCircle size={16} /> WhatsApp
      </a>
      <a
        href={site.phoneHref}
        aria-label="Call Kibco Coffee"
        className="inline-flex items-center gap-2 rounded-2xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-[var(--accent-foreground)] shadow-lg shadow-black/20 transition hover:translate-y-[-1px]"
      >
        <PhoneCall size={16} /> Call
      </a>
    </div>
  );
}
