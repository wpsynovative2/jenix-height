"use client";

import Image from "next/image";
import { useId, useState } from "react";

import { useEnquiry } from "@/components/enquiry/enquiry-provider";
import { ExpandIcon } from "@/components/icons";
import { Lightbox, type LightboxItem } from "@/components/lightbox";
import { ISO_VIEWS, PLAN_OPTIONS, PLAN_VIEWBOX, type PlanOption, type Unit } from "@/lib/floor-plans";
import { btn, headingClass } from "@/lib/ui";

const { width: W, height: H } = PLAN_VIEWBOX;

const unitLabel = (unit: Unit) => `Unit ${unit.no}, ${unit.type}`;

export function FloorPlans() {
  const [optionIndex, setOptionIndex] = useState(0);
  const [unitIndex, setUnitIndex] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const [lightbox, setLightbox] = useState<{ items: LightboxItem[]; index: number; pannable: boolean } | null>(null);
  const uid = useId();
  const openEnquiry = useEnquiry();

  const option = PLAN_OPTIONS[optionIndex];
  const unit = option.units[unitIndex] ?? option.units[0];

  const chooseOption = (index: number) => {
    setOptionIndex(index);
    setUnitIndex(0);
    setHovered(null);
  };

  const planItems: LightboxItem[] = PLAN_OPTIONS.map((o) => ({
    image: o.image,
    alt: `${o.name} floor plan: ${o.mix}`,
    caption: `${o.name}: ${o.mix}`,
  }));
  const isoItems: LightboxItem[] = ISO_VIEWS.map((iso) => ({
    image: iso.image,
    alt: `3D isometric view of ${iso.label}, 1 BHK, ${iso.area} sq.ft`,
    caption: `${iso.label}, 1 BHK, ${iso.area} sq.ft carpet`,
  }));

  return (
    <section id="floor-plans" className="bg-silk/60 py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-10">
        <div className="grid gap-6 px-2 md:grid-cols-2 md:items-end">
          <h2 data-reveal="title" className={`${headingClass} text-cocoa-soft`}>
            Floor plans
          </h2>
          <p data-reveal="up" className="[--reveal-delay:0.2s] max-w-lg text-[15.5px] leading-[1.85] text-cocoa-soft md:justify-self-end md:text-base">
            The typical floor has four 1 BHK homes. On the Jodi floor, two of them join into a 1+1 Jodi flat. Choose a
            layout, then select a unit to see its rooms and carpet area.
          </p>
        </div>

        {/* Layout options */}
        <div
          role="tablist"
          aria-label="Floor layouts"
          data-reveal="stagger"
          className="[--reveal-step:0.08s] mt-12 grid grid-cols-2 gap-2 lg:max-w-3xl">
          {PLAN_OPTIONS.map((o, i) => (
            <button
              key={o.id}
              type="button"
              role="tab"
              id={`${uid}-tab-${o.id}`}
              aria-selected={i === optionIndex}
              aria-controls={`${uid}-panel`}
              onClick={() => chooseOption(i)}
              className={`rounded-lg border px-4 py-3.5 text-left transition-colors sm:px-5 ${
                i === optionIndex
                  ? "border-rust bg-rust text-ivory"
                  : "border-cocoa/15 bg-ivory/70 text-cocoa hover:border-gold"
              }`}
            >
              <span className="block font-display text-xl leading-tight">{o.name}</span>
              <span className={`mt-1 block text-[13px] leading-snug ${i === optionIndex ? "text-ivory/80" : "text-cocoa-soft"}`}>
                {o.mix}
              </span>
            </button>
          ))}
        </div>

        <div
          id={`${uid}-panel`}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-${option.id}`}
          className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_23rem] xl:items-start"
        >
          {/* Plan */}
          <div data-reveal="up" className="rounded-xl bg-[#f3f1ec] p-2 shadow-[0_30px_70px_-40px_rgb(59_36_24/0.55)] ring-1 ring-cocoa/10 sm:p-4">
            <PlanCanvas
              option={option}
              selected={unitIndex}
              hovered={hovered}
              onSelect={setUnitIndex}
              onHover={setHovered}
            />
            <div className="flex flex-wrap items-center justify-between gap-3 px-1 pt-3 sm:px-2">
              <p className="text-[13px] text-cocoa-soft">Select a unit on the plan to see its details.</p>
              <button
                type="button"
                onClick={() => setLightbox({ items: planItems, index: optionIndex, pannable: true })}
                className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[13px] font-medium text-rust transition hover:bg-rust/5"
              >
                <ExpandIcon width={16} height={16} /> View full plan
              </button>
            </div>

            {/* Unit chooser for small screens, where the plan labels get too small to tap */}
            <div className="mt-2 flex gap-2 overflow-x-auto px-1 pb-1 sm:hidden">
              {option.units.map((u, i) => (
                <button
                  key={u.no}
                  type="button"
                  onClick={() => setUnitIndex(i)}
                  aria-pressed={i === unitIndex}
                  className={`shrink-0 rounded-full border px-4 py-2 text-[13px] transition ${
                    i === unitIndex ? "border-night bg-night text-ivory" : "border-cocoa/20 text-cocoa"
                  }`}
                >
                  {u.no} {u.type}
                </button>
              ))}
            </div>
          </div>

          {/* Unit details */}
          <aside
            // Rises under the plan on small screens; slides in beside it on wide ones.
            data-reveal="up"
            aria-live="polite"
            aria-label={`Details for ${unitLabel(unit)}`}
            className="xl:[--reveal:reveal-right] flex flex-col rounded-xl bg-ivory p-7 ring-1 ring-gold/40 sm:p-8"
          >
            <div key={`${option.id}-${unit.no}`} className="animate-swap">
              <p className="text-[13px] text-cocoa-soft">
                {option.name}, unit {unit.no}
              </p>
              <div className="mt-2 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-[2.6rem] leading-none text-cocoa">{unit.type}</h3>
                <p className="text-right text-[13px] text-cocoa-soft">
                  <span className="block font-display text-[2rem] leading-none text-rust">{unit.carpet}</span>
                  sq.ft carpet
                </p>
              </div>

              <dl className="mt-6 divide-y divide-gold/25 border-y border-gold/35 text-[14px]">
                {unit.rooms.map((room, i) => (
                  <div key={`${room.name}-${i}`} className="flex justify-between gap-4 py-2.5">
                    <dt className="text-cocoa-soft">{room.name}</dt>
                    <dd className="font-medium text-cocoa tabular-nums">{room.size}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {unit.iso && (
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    items: isoItems,
                    index: ISO_VIEWS.findIndex((iso) => iso.label === unit.iso?.label),
                    pannable: false,
                  })
                }
                className="group mt-6 overflow-hidden rounded-lg bg-silk-texture p-3 text-left"
              >
                <Image
                  src={unit.iso.image}
                  alt={`3D isometric view of ${unit.iso.label}`}
                  sizes="340px"
                  className="mx-auto h-36 w-auto object-contain transition duration-500 group-hover:scale-[1.04]"
                />
                <span className="mt-1 block text-center text-[12.5px] text-cocoa-soft">See the 3D view</span>
              </button>
            )}

            <p className="mt-6 text-[12px] leading-relaxed text-cocoa-soft/85">
              Carpet area as marked (R.A.) on the architect&apos;s plan. Furniture is shown for reference.
            </p>

            <div className="mt-auto grid gap-2.5 pt-6">
              <button
                type="button"
                className={btn.primary}
                onClick={() =>
                  openEnquiry({
                    intent: "price",
                    source: "floor-plans",
                    configuration: unit.configuration,
                    context: `${option.name}, unit ${unit.no}: ${unit.type}, ${unit.carpet} sq.ft`,
                  })
                }
              >
                Get the price for this unit
              </button>
              <button
                type="button"
                className={btn.outline}
                onClick={() =>
                  openEnquiry({
                    intent: "visit",
                    source: "floor-plans",
                    configuration: unit.configuration,
                    context: `${option.name}, unit ${unit.no}: ${unit.type}, ${unit.carpet} sq.ft`,
                  })
                }
              >
                Book a site visit
              </button>
            </div>
          </aside>
        </div>

        {/* 3D views */}
        <div className="mt-20">
          <h3 data-reveal="up" className="px-2 font-display text-[1.9rem] leading-tight text-cocoa">
            The 1 BHK homes in 3D
          </h3>
          <ul
            data-reveal="stagger"
            className="mt-8 grid grid-cols-2 gap-3 [--reveal-child:reveal-zoom] [--reveal-step:0.12s] lg:grid-cols-4 lg:gap-5"
          >
            {ISO_VIEWS.map((iso, i) => (
              <li key={iso.label}>
                <button
                  type="button"
                  onClick={() => setLightbox({ items: isoItems, index: i, pannable: false })}
                  className="group block w-full overflow-hidden rounded-xl bg-silk-texture px-3 pt-5 pb-4 text-left ring-1 ring-gold/30 transition hover:ring-gold"
                  aria-label={`Enlarge 3D view of ${iso.label}`}
                >
                  <Image
                    src={iso.image}
                    alt={`3D isometric view of ${iso.label}, a 1 BHK of ${iso.area} sq.ft`}
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="mx-auto aspect-[4/3] h-auto w-full object-contain transition duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="mt-3 flex items-baseline justify-between px-2">
                    <span className="font-display text-xl text-cocoa">{iso.label}</span>
                    <span className="text-[13px] text-cocoa-soft">{iso.area} sq.ft</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Lightbox
        items={lightbox?.items ?? []}
        index={lightbox ? lightbox.index : null}
        pannable={lightbox?.pannable}
        onIndexChange={(index) =>
          setLightbox((prev) => (prev && index !== null ? { ...prev, index } : null))
        }
      />
    </section>
  );
}

function PlanCanvas({
  option,
  selected,
  hovered,
  onSelect,
  onHover,
}: {
  option: PlanOption;
  selected: number;
  hovered: number | null;
  onSelect: (index: number) => void;
  onHover: (index: number | null) => void;
}) {
  const active = option.units[selected];
  const spotlight = `M0 0H${W}V${H}H0Z M${active.points.split(" ").join(" L")}Z`;

  return (
    <div className="relative aspect-[2/1] w-full overflow-hidden rounded-lg">
      <Image
        key={option.id}
        src={option.image}
        alt={`${option.name} floor plan with ${option.mix.toLowerCase()}`}
        fill
        sizes="(min-width: 1280px) 64vw, 96vw"
        placeholder="blur"
        className="animate-plan-in object-cover"
      />

      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
        {/* Dim everything except the selected unit */}
        <path d={spotlight} fillRule="evenodd" className="fill-[rgb(246_237_224/0.5)] transition-all duration-500" />
        {option.units.map((u, i) => {
          const isSelected = i === selected;
          const isHovered = i === hovered && !isSelected;
          return (
            <polygon
              key={`${option.id}-${u.no}`}
              points={u.points}
              onClick={() => onSelect(i)}
              onMouseEnter={() => onHover(i)}
              onMouseLeave={() => onHover(null)}
              vectorEffect="non-scaling-stroke"
              className={`cursor-pointer transition-[fill,stroke] duration-300 ${
                isSelected
                  ? "fill-[rgb(185_138_62/0.1)] stroke-rust [stroke-width:2.5]"
                  : isHovered
                    ? "fill-[rgb(185_138_62/0.22)] stroke-gold [stroke-width:2]"
                    : "fill-transparent stroke-transparent"
              }`}
            />
          );
        })}
      </svg>

      {/* Unit labels double as accessible buttons */}
      {option.units.map((u, i) => {
        const isSelected = i === selected;
        return (
          <button
            key={`${option.id}-badge-${u.no}`}
            type="button"
            onClick={() => onSelect(i)}
            onMouseEnter={() => onHover(i)}
            onMouseLeave={() => onHover(null)}
            aria-pressed={isSelected}
            aria-label={`${unitLabel(u)}, ${u.carpet} sq.ft`}
            style={{
              left: `${(u.badge.x / W) * 100}%`,
              top: `${(u.badge.y / H) * 100}%`,
              animationDelay: `${0.25 + i * 0.09}s`,
            }}
            className={`absolute hidden -translate-x-1/2 -translate-y-1/2 animate-pop items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-[0.08em] whitespace-nowrap shadow-md ring-1 transition-colors sm:flex md:px-3.5 md:text-[12.5px] ${
              isSelected
                ? "bg-gold-light text-night ring-gold"
                : "bg-night/85 text-ivory ring-ivory/20 hover:bg-night"
            }`}
          >
            <span>{u.no}</span>
            <span className={`h-3 w-px ${isSelected ? "bg-night/30" : "bg-ivory/35"}`} aria-hidden="true" />
            <span>{u.type}</span>
          </button>
        );
      })}
    </div>
  );
}
