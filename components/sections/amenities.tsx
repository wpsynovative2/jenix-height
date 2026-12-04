"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";

import { AMENITIES } from "@/lib/content";
import { headingClass } from "@/lib/ui";

export function Amenities() {
  const [selected, setSelected] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();
  const current = AMENITIES[selected];

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    let next: number | undefined;
    if (event.key in keys) next = (selected + keys[event.key] + AMENITIES.length) % AMENITIES.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = AMENITIES.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="amenities" data-tone="dark" className="bg-rust-texture text-ivory">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-24 md:px-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20 lg:py-32">
        <div className="flex min-w-0 flex-col">
          <h2 data-reveal="title" className={`${headingClass} text-ivory`}>
            Life finds its rhythm
          </h2>
          <p data-reveal="up" className="mt-6 max-w-md text-[15.5px] leading-[1.85] text-ivory/80 [--reveal-delay:0.2s]">
            In spaces shaped by fluidity and grace, every amenity is placed where it is most enjoyed: the pool, café and
            fire-pit lounge on the roof, and a welcoming lobby at the entrance.
          </p>

          <div
            role="tablist"
            aria-label="Amenities"
            aria-orientation="vertical"
            data-reveal="stagger"
            className="[--reveal-delay:0.3s] [--reveal-step:0.08s] -mx-6 mt-10 flex gap-2 overflow-x-auto px-6 pb-2 [scrollbar-width:none] lg:mx-0 lg:mt-12 lg:block lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {AMENITIES.map((amenity, i) => {
              const isSelected = i === selected;
              return (
                <button
                  key={amenity.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${uid}-tab-${amenity.id}`}
                  aria-selected={isSelected}
                  aria-controls={`${uid}-panel`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setSelected(i)}
                  onKeyDown={onKeyDown}
                  className={`shrink-0 rounded-full border px-5 py-2.5 text-left text-sm whitespace-nowrap transition-colors lg:flex lg:w-full lg:items-baseline lg:gap-5 lg:rounded-none lg:border-0 lg:border-t lg:px-0 lg:py-5 lg:whitespace-normal ${
                    isSelected
                      ? "border-gold-light bg-ivory/10 text-ivory lg:border-ivory/25 lg:bg-transparent"
                      : "border-ivory/25 text-ivory/65 hover:text-ivory lg:border-ivory/15"
                  }`}
                >
                  <span
                    className={`hidden h-px shrink-0 self-center bg-gold-light transition-[width] duration-500 lg:block ${
                      isSelected ? "w-10" : "w-0"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="lg:font-display lg:text-[1.7rem] lg:leading-tight">{amenity.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${current.id}`}>
          <div
            data-reveal="curtain"
            className="relative aspect-square overflow-hidden rounded-t-[min(40vw,22rem)] shadow-[0_40px_80px_-40px_rgb(0_0_0/0.6)] ring-1 ring-gold-light/30 sm:aspect-[5/4] lg:aspect-[4/5]">
            {AMENITIES.map((amenity, i) => (
              <Image
                key={amenity.id}
                src={amenity.image}
                alt={i === selected ? amenity.alt : ""}
                aria-hidden={i !== selected}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                placeholder="blur"
                className={`object-cover transition-[opacity,scale] duration-[1400ms] ease-[var(--ease-silk)] ${
                  i === selected ? "scale-100 opacity-100" : "scale-[1.08] opacity-0"
                }`}
              />
            ))}
          </div>
          <p className="mt-6 max-w-lg font-display text-[1.45rem] leading-snug text-ivory" aria-live="polite">
            <span key={current.id} className="block animate-swap">
              {current.text}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
