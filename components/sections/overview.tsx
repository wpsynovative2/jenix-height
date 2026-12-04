import Image from "next/image";

import wordmark from "@/public/images/brand/jenix-wordmark-gold.webp";
import { CountUp } from "@/components/count-up";
import { headingClass } from "@/lib/ui";

const FACTS = [
  { value: "23", label: "storeys above Mahim West" },
  { value: "257–847", label: "sq.ft carpet, studio to 3 BHK" },
  { value: "3", label: "lifts on every floor" },
  { value: "0.5 km", label: "to Mahim railway station" },
];

export function Overview() {
  return (
    <section id="overview" className="relative overflow-hidden bg-silk-texture py-24 md:py-36">
      {/* soft vignette so the silk reads as a backdrop, not a pattern */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgb(220_196_161/0.45))]" />

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        {/* The foil wordmark is unveiled left to right, then catches the light now and then. */}
        <div
          data-reveal="wipe"
          className="glint mx-auto w-[min(80vw,600px)] [--glint-mask:url(/images/brand/jenix-wordmark-gold.webp)]"
        >
          <Image src={wordmark} alt="Jenix" sizes="(min-width: 768px) 600px, 80vw" className="block h-auto w-full" />
        </div>
        <h2 data-reveal="title" className={`${headingClass} mx-auto mt-10 max-w-4xl text-cocoa-soft [--reveal-delay:0.35s]`}>
          A visionary legacy, rising with timeless stature
        </h2>
        <p
          data-reveal="up"
          className="mx-auto mt-7 max-w-[40rem] text-[15.5px] leading-[1.85] text-cocoa-soft [--reveal-delay:0.5s] md:text-[17px]"
        >
          Rising 23 storeys above Mahim, Jenix Heights presents a new vision of contemporary architecture. Its
          distinctive form, brought to life through fluid and graceful curves, creates an architectural expression
          that celebrates the art of living.
        </p>
      </div>

      <dl
        data-reveal="stagger"
        className="relative mx-auto mt-16 grid max-w-5xl grid-cols-2 px-6 [--reveal-step:0.14s] md:mt-20 md:grid-cols-4"
      >
        {FACTS.map((fact, i) => (
          <div
            key={fact.label}
            className={`flex flex-col-reverse px-3 py-5 text-center md:py-2 ${i > 0 ? "md:border-l md:border-gold/45" : ""} ${
              i % 2 === 1 ? "border-l border-gold/45 md:border-l" : ""
            } ${i > 1 ? "border-t border-gold/45 md:border-t-0" : ""}`}
          >
            <dt className="mt-3 text-[13px] leading-snug text-cocoa-soft">{fact.label}</dt>
            <dd className="font-display text-[clamp(2.2rem,4vw,3rem)] leading-none font-light text-foil">
              <CountUp value={fact.value} delay={200 + i * 140} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
