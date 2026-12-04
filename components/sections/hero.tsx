import Image from "next/image";

import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { DownloadIcon } from "@/components/icons";
import { Monogram } from "@/components/monogram";
import { IMAGES } from "@/lib/content";
import { btn } from "@/lib/ui";

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Jenix Heights"
      data-tone="dark"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-night"
    >
      {/* The photo drifts slower than the page as it scrolls away. */}
      <div className="hero-drift absolute inset-0 -z-10">
        <Image
          src={IMAGES.sunsetPanorama}
          alt="Jenix Heights, a 23-storey tower with a curved lit façade, beside a wide avenue at sunset"
          fill
          preload
          sizes="(max-aspect-ratio: 2/1) 200vh, 100vw"
          placeholder="blur"
          className="animate-hero-image object-cover object-[24%_60%] md:object-[30%_60%]"
        />
      </div>
      {/* Legibility washes: darker at the top for the header, and towards the panel on large screens. */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-night/45 via-transparent to-night/70 lg:to-transparent" />
      <div className="absolute inset-0 -z-10 hidden bg-gradient-to-l from-night/55 via-night/10 to-transparent lg:block" />

      <div className="hero-lift mx-auto flex w-full max-w-[1400px] flex-1 items-end px-4 pt-28 pb-6 sm:px-8 lg:items-center lg:justify-end lg:px-10 lg:pb-16">
        <div className="frame-gold w-full animate-hero-card bg-ivory/95 px-7 py-9 text-center shadow-[0_30px_80px_-30px_rgb(29_20_17/0.7)] backdrop-blur-sm sm:px-12 sm:py-12 lg:max-w-[33rem]">
          <div className="seq [--seq-delay:0.6s]">
            <Monogram className="mx-auto h-12 w-[55px] text-gold" />
            <p className="mt-4 font-display text-[0.95rem] font-semibold tracking-[0.32em] text-rust uppercase">
              Jenix Heights
            </p>
            <h1 className="mt-5 font-display text-[clamp(2.1rem,4.2vw,3.25rem)] leading-[1.08] font-light text-cocoa">
              A bold 23-storey landmark in Mahim West
            </h1>
            <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
            <p className="mx-auto mt-6 max-w-sm text-[15px] leading-[1.75] text-cocoa-soft">
              Studio to 3 BHK sea-view residences with a rooftop pool and café, two minutes from Mahim station.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <EnquiryButton intent="general" source="hero" className={btn.primary}>
                Enquire now
              </EnquiryButton>
              <EnquiryButton intent="brochure" source="hero" className={btn.outline}>
                <DownloadIcon width={17} height={17} />
                Download brochure
              </EnquiryButton>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue: a bead of light running down a gold hairline */}
      <a
        href="#overview"
        aria-label="Scroll to the overview"
        className="group absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[12px] tracking-[0.2em] text-ivory/85 transition-colors [text-shadow:0_1px_10px_rgb(29_20_17/0.9)] hover:text-ivory lg:flex"
      >
        <span className="animate-[swap-in_1s_var(--ease-silk)_1.6s_both]">Scroll</span>
        <span className="relative h-14 w-px overflow-hidden bg-ivory/45 shadow-[0_0_8px_rgb(29_20_17/0.8)]">
          <span className="absolute inset-x-0 top-0 h-5 animate-scroll-cue bg-gradient-to-b from-transparent via-gold-light to-transparent" />
        </span>
      </a>
    </section>
  );
}
