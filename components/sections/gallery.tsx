"use client";

import Image from "next/image";
import { useMemo, useState, type CSSProperties } from "react";

import { Lightbox } from "@/components/lightbox";
import { GALLERY, type GalleryCategory } from "@/lib/content";
import { headingClass } from "@/lib/ui";

const FILTERS: ("All" | GalleryCategory)[] = ["All", "Exterior", "Lobby", "Rooftop"];

export function Gallery() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);

  const items = useMemo(
    () => (filter === "All" ? GALLERY : GALLERY.filter((item) => item.category === filter)),
    [filter],
  );

  return (
    <section id="gallery" aria-labelledby="gallery-title" data-tone="dark" className="bg-night py-24 text-ivory md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="gallery-title" data-reveal="title" className={`${headingClass} text-ivory`}>
              A closer look
            </h2>
            <p data-reveal="up" className="mt-5 max-w-md text-[15px] leading-relaxed text-ivory/70 [--reveal-delay:0.2s]">
              Artist&apos;s impressions of the tower, the entrance lobby and the rooftop.
            </p>
          </div>
          <div
            data-reveal="stagger"
            className="flex flex-wrap gap-2 [--reveal-delay:0.3s] [--reveal-step:0.07s]"
            role="group"
            aria-label="Filter images"
          >
            {FILTERS.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setFilter(name)}
                aria-pressed={filter === name}
                className={`rounded-full border px-5 py-2 text-[13.5px] transition-colors ${
                  filter === name
                    ? "border-gold-light bg-gold-light text-night"
                    : "border-ivory/25 text-ivory/80 hover:border-ivory/60 hover:text-ivory"
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
          {items.map((item, i) => (
            <li
              key={item.image.src}
              data-reveal="curtain"
              style={{ "--reveal-delay": `${(i % 3) * 0.1}s` } as CSSProperties}
              className="break-inside-avoid overflow-hidden rounded-sm"
            >
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group relative block w-full overflow-hidden rounded-sm"
                aria-label={`Enlarge: ${item.alt}`}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  placeholder="blur"
                  className="h-auto w-full transition duration-700 ease-[var(--ease-silk)] group-hover:scale-[1.03]"
                />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/80 to-transparent px-4 pt-10 pb-3 text-left text-[13px] text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                  {item.category}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Lightbox
        items={items.map((item) => ({ image: item.image, alt: item.alt }))}
        index={open}
        onIndexChange={setOpen}
      />
    </section>
  );
}
