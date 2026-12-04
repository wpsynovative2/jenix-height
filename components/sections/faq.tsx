import { ChevronIcon } from "@/components/icons";
import { FAQS } from "@/lib/content";
import { headingClass } from "@/lib/ui";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-ivory py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:px-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20">
        <div>
          <h2 id="faq-title" data-reveal="title" className={`${headingClass} text-cocoa-soft`}>
            Questions buyers ask
          </h2>
          <p data-reveal="up" className="mt-5 max-w-sm text-[15px] leading-relaxed text-cocoa-soft [--reveal-delay:0.2s]">
            Can&apos;t find your answer? Call us or send the form below and we&apos;ll get back to you.
          </p>
        </div>

        <div data-reveal="stagger" className="border-t border-gold/40 [--reveal-step:0.08s]">
          {FAQS.map((faq) => (
            <details key={faq.q} className="group border-b border-gold/40">
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 font-display text-[1.45rem] leading-snug text-cocoa transition-colors hover:text-rust">
                {faq.q}
                <ChevronIcon
                  direction="down"
                  className="shrink-0 text-gold transition-transform duration-300 group-open:rotate-180"
                />
              </summary>
              <p className="max-w-2xl pb-7 text-[15.5px] leading-[1.85] text-cocoa-soft">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
