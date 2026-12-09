import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { CONFIGURATIONS, type Configuration } from "@/lib/content";
import { btn, headingClass } from "@/lib/ui";

const TONES: Record<Configuration["tone"], { panel: string; name: string; muted: string; rule: string; cta: string }> = {
  silk: {
    panel: "bg-silk text-cocoa",
    name: "text-cocoa",
    muted: "text-cocoa-soft",
    rule: "bg-gold/50",
    cta: btn.outline,
  },
  ivory: {
    panel: "bg-white/60 text-cocoa ring-1 ring-gold/45 ring-inset",
    name: "text-cocoa",
    muted: "text-cocoa-soft",
    rule: "bg-gold/50",
    cta: btn.primary,
  },
  rust: {
    panel: "bg-rust-texture text-ivory",
    name: "text-ivory",
    muted: "text-ivory/80",
    rule: "bg-gold-light/50",
    cta: btn.light,
  },
  night: {
    panel: "bg-night text-ivory",
    name: "text-foil",
    muted: "text-ivory/75",
    rule: "bg-gold/50",
    cta: btn.gold,
  },
};

export function Configurations() {
  return (
    <section id="configurations" className="bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end">
          <h2 data-reveal="title" className={`${headingClass} max-w-md text-cocoa-soft`}>
            Two ways to call it home
          </h2>
          <p data-reveal="up" className="[--reveal-delay:0.2s] max-w-lg text-[15.5px] leading-[1.85] text-cocoa-soft md:justify-self-end md:text-base">
            Carpet areas from 407 to 847 sq.ft. Prices depend on the floor and layout, so ask us for the current price
            list.
          </p>
        </div>

        <ul
          data-reveal="stagger"
          className="mx-auto mt-14 grid max-w-3xl gap-5 [--reveal-child:reveal-rise] [--reveal-duration:1.3s] [--reveal-step:0.14s] sm:grid-cols-2"
        >
          {CONFIGURATIONS.map((config) => {
            const tone = TONES[config.tone];
            return (
              <li
                key={config.id}
                className={`flex flex-col rounded-t-full px-7 pt-20 pb-8 text-center sm:pt-24 ${tone.panel}`}
              >
                <h3 className={`font-display text-[2.6rem] leading-none font-light ${tone.name}`}>{config.name}</h3>
                <p className={`mt-4 text-sm ${tone.muted}`}>
                  <span className="font-display text-[1.6rem] text-current">{config.area}</span> sq.ft carpet
                </p>
                <span className={`mx-auto my-6 h-px w-16 ${tone.rule}`} aria-hidden="true" />
                <p className={`text-[15px] leading-relaxed ${tone.muted}`}>{config.summary}</p>
                <ul className={`mt-5 space-y-1.5 text-[14px] leading-relaxed ${tone.muted}`}>
                  {config.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <EnquiryButton
                    intent="price"
                    source="configurations"
                    configuration={config.configuration}
                    context={`${config.name}, ${config.area} sq.ft`}
                    className={`${tone.cta} w-full`}
                  >
                    Get the price
                  </EnquiryButton>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
