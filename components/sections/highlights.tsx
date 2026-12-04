import Image from "next/image";
import type { CSSProperties } from "react";

import { HighlightGlyph } from "@/components/icons";
import { HIGHLIGHTS, IMAGES } from "@/lib/content";
import { headingClass } from "@/lib/ui";

export function Highlights() {
  return (
    <section id="highlights" className="bg-ivory">
      <div data-tone="dark" data-reveal="curtain" className="relative h-[52vh] min-h-[320px] overflow-hidden md:h-auto md:aspect-[3/1]">
        <Image
          src={IMAGES.rooftopCrown}
          alt="The rooftop terraces of Jenix Heights, lit at night above the treetops"
          fill
          sizes="(max-width: 767px) 160vh, 100vw"
          placeholder="blur"
          className="parallax object-cover object-[45%_40%]"
        />
      </div>

      <div className="bg-silk-texture">
        <div className="mx-auto grid max-w-6xl items-stretch gap-8 px-6 py-14 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.25fr)] md:gap-14 md:py-0">
          <h2 data-reveal="title" className={`${headingClass} self-center text-cocoa-soft md:py-14 md:text-center`}>
            Architecture beyond the horizon
          </h2>
          <div data-reveal="grow-y" className="hidden w-16 bg-rust [--reveal-duration:1.6s] md:block" aria-hidden="true" />
          <p
            data-reveal="up"
            className="self-center text-[15.5px] leading-[1.85] text-cocoa-soft [--reveal-delay:0.3s] md:py-14 md:text-base"
          >
            The lines of Jenix Heights are not merely designed to be seen; they are engineered to shape experiences.
            Balancing light, space and uninterrupted continuity, this is architecture designed for tomorrow, yet created
            to carry lasting meaning.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <h3 className="sr-only">Project highlights</h3>
        <ul className="grid gap-px bg-gold/35 sm:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.map((item, i) => (
            <li
              key={item.title}
              data-reveal="stagger"
              // Items in the same row arrive one after another.
              style={{ "--reveal-delay": `${(i % 3) * 0.12}s` } as CSSProperties}
              className="flex gap-5 bg-ivory px-2 py-8 sm:px-8 sm:last:col-span-2 lg:py-10 lg:last:col-span-1"
            >
              <HighlightGlyph name={item.icon} className="mt-1 shrink-0 text-gold" />
              <div>
                <p className="font-display text-[1.45rem] leading-snug text-cocoa">{item.title}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-cocoa-soft">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
