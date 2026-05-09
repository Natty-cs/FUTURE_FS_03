import type { Metadata } from "next";
import Image from "next/image";

import { FadeIn } from "@/components/fade-in";
import { galleryImages } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Take a visual walk through Kibco Coffee in Axum - buna ceremony moments, espresso craft, and Ethiopian coffee community.",
  openGraph: {
    title: "Kibco Coffee Gallery",
    description: "Inside the coffee house, behind the bar, and around the buna table."
  }
};

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <FadeIn direction="up">
        <h1 className="text-5xl sm:text-6xl">Gallery</h1>
        <p className="mt-4 max-w-2xl text-[var(--muted-foreground)]">
          A few moments from everyday life at Kibco - jebena pours, careful espresso shots, and warm conversations in Axum.
        </p>
      </FadeIn>

      <div className="masonry-grid mt-10">
        {galleryImages.map((image, idx) => {
          const isAboveFold = idx < 3;
          return (
            <FadeIn key={image.src} direction="up" delay={(idx % 3) * 80} className="masonry-item">
              <figure className="group relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={900}
                  height={1200}
                  loading={isAboveFold ? "eager" : "lazy"}
                  priority={isAboveFold}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  quality={75}
                  className="h-auto w-full transition duration-500 group-hover:scale-[1.02]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-sm text-white opacity-0 transition group-hover:opacity-100">
                  {image.caption}
                </figcaption>
              </figure>
            </FadeIn>
          );
        })}
      </div>
    </div>
  );
}
