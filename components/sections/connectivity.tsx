import Image from "next/image";

import localityMap from "@/public/images/location/locality-map.webp";
import { PinIcon } from "@/components/icons";
import { LIFESTYLE, NEARBY, TRANSIT } from "@/lib/content";
import { directionsHref } from "@/lib/site";
import { headingClass } from "@/lib/ui";

const LIFESTYLE_HEIGHTS = ["lg:h-[26rem]", "lg:h-[32rem]", "lg:h-[29rem]", "lg:h-[23rem]"];

export function Connectivity() {
  return (
    <section id="connectivity" className="bg-ivory py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 md:px-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <figure className="lg:sticky lg:top-24 lg:self-start">
          <div data-reveal="wipe" className="border border-gold/50 p-2">
            <Image
              src={localityMap}
              alt="Illustrated map of Mahim showing Jenix Heights beside Mahim Junction station, with nearby hospitals, schools, banks and Mahim Beach"
              sizes="(min-width: 1024px) 40vw, 92vw"
              placeholder="blur"
              className="h-auto w-full"
            />
          </div>
          <figcaption data-reveal="fade" className="[--reveal-delay:0.8s] mt-4 flex flex-wrap items-center justify-between gap-3 text-[13px] text-cocoa-soft">
            <span>Map not to scale.</span>
            <a
              href={directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-rust underline-offset-4 hover:underline"
            >
              <PinIcon width={16} height={16} /> Get directions to the site office
            </a>
          </figcaption>
        </figure>

        <div>
          <h2 data-reveal="title" className={`${headingClass} text-cocoa-soft`}>
            Seamlessly connected, centrally positioned
          </h2>
          <p data-reveal="up" className="[--reveal-delay:0.2s] mt-6 max-w-xl text-[15.5px] leading-[1.85] text-cocoa-soft md:text-base">
            Jenix Heights sits at the crossroads of convenience, with Mahim station a two-minute walk away. Mumbai&apos;s
            key business districts and lifestyle destinations are within easy reach, so connectivity becomes part of
            everyday life.
          </p>

          <h3 data-reveal="up" className="mt-14 font-display text-[1.7rem] text-cocoa">
            Getting around
          </h3>
          <ol
            data-reveal="stagger"
            className="reveal-line relative mt-6 pl-8 [--reveal-child:reveal-left] [--reveal-step:0.11s] before:absolute before:inset-y-0 before:left-0 before:w-px before:bg-gold/50"
          >
            {TRANSIT.map((stop) => (
              <li key={stop.name} className="relative flex items-baseline justify-between gap-6 py-3.5">
                <span
                  className="absolute top-1/2 -left-9 size-[9px] -translate-y-1/2 rounded-full bg-rust ring-4 ring-ivory"
                  aria-hidden="true"
                />
                <span className="text-[15.5px] text-cocoa">{stop.name}</span>
                <span className="shrink-0 text-right">
                  <span className="font-display text-[1.45rem] leading-none text-rust">{stop.distance}</span>
                  {stop.time && <span className="ml-2 text-[13px] text-cocoa-soft">{stop.time}</span>}
                </span>
              </li>
            ))}
          </ol>

          <h3 data-reveal="up" className="mt-14 font-display text-[1.7rem] text-cocoa">
            Around the neighbourhood
          </h3>
          <div data-reveal="stagger" className="mt-6 grid gap-x-10 gap-y-9 [--reveal-step:0.12s] sm:grid-cols-2">
            {NEARBY.map((group) => (
              <div key={group.group}>
                <h4 className="text-[13px] font-medium tracking-[0.04em] text-cocoa">{group.group}</h4>
                <ul className="mt-3 space-y-2">
                  {group.places.map((place) => (
                    <li key={place.name} className="flex items-baseline gap-2 text-[14.5px] text-cocoa-soft">
                      <span>{place.name}</span>
                      <span className="mb-1 flex-1 border-b border-dotted border-gold/60" aria-hidden="true" />
                      <span className="whitespace-nowrap tabular-nums text-cocoa">{place.distance}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-24 max-w-7xl px-6 md:px-10">
        <ul
          data-reveal="stagger"
          className="grid grid-cols-2 items-start gap-3 [--reveal-child:reveal-rise] [--reveal-duration:1.3s] [--reveal-step:0.14s] sm:gap-5 lg:grid-cols-4"
        >
          {LIFESTYLE.map((item, i) => (
            <li key={item.label} className="bg-sand/45">
              <div className={`relative aspect-[3/4] overflow-hidden lg:aspect-auto ${LIFESTYLE_HEIGHTS[i]}`}>
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  placeholder="blur"
                  className="parallax object-cover"
                />
              </div>
              <div className="px-4 py-5 text-center">
                <p className="text-[13px] tracking-[0.3em] text-rust uppercase">{item.label}</p>
                <p className="mt-1.5 text-[13px] text-cocoa-soft">{item.place}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
