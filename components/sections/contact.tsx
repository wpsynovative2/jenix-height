import { EnquiryForm } from "@/components/enquiry/enquiry-form";
import { PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/icons";
import { SITE, directionsHref, mapEmbedSrc, whatsappHref } from "@/lib/site";
import { headingClass } from "@/lib/ui";

export function Contact() {
  return (
    <section id="contact" className="bg-silk-texture py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 md:px-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <div>
          <h2 data-reveal="title" className={`${headingClass} text-cocoa-soft`}>
            Visit us in Mahim
          </h2>
          <p data-reveal="up" className="[--reveal-delay:0.2s] mt-6 max-w-md text-[15.5px] leading-[1.85] text-cocoa-soft md:text-base">
            See the site, walk through the plans and get the current price list. Call ahead and we&apos;ll have
            everything ready for you.
          </p>

          <ul data-reveal="stagger" className="mt-10 space-y-3 [--reveal-child:reveal-left] [--reveal-delay:0.25s]">
            {SITE.phones.map((phone) => (
              <li key={phone.tel}>
                <a
                  href={`tel:${phone.tel}`}
                  className="group inline-flex items-center gap-4 font-display text-[2rem] leading-none text-cocoa transition-colors hover:text-rust"
                >
                  <span className="flex size-10 items-center justify-center rounded-full border border-gold/60 text-gold transition-colors group-hover:border-rust group-hover:text-rust">
                    <PhoneIcon width={17} height={17} />
                  </span>
                  {phone.display}
                </a>
              </li>
            ))}
            <li>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-4 text-[15px] font-medium text-cocoa transition-colors hover:text-rust"
              >
                <span className="flex size-10 items-center justify-center rounded-full border border-gold/60 text-gold transition-colors group-hover:border-rust group-hover:text-rust">
                  <WhatsAppIcon width={18} height={18} />
                </span>
                Message us on WhatsApp
              </a>
            </li>
          </ul>

          <div data-reveal="stagger" className="mt-12 grid gap-8 [--reveal-step:0.15s] sm:grid-cols-2">
            {[SITE.siteOffice, SITE.corporateOffice].map((office) => (
              <address key={office.label} className="not-italic">
                <p className="text-[13px] font-medium tracking-[0.04em] text-cocoa">{office.label}</p>
                <p className="mt-2 text-[14.5px] leading-relaxed text-cocoa-soft">
                  {office.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              </address>
            ))}
          </div>

          <div data-reveal="up" className="mt-10 overflow-hidden rounded-lg ring-1 ring-gold/40">
            <iframe
              title="Map showing the Jenix Heights site office on MM Chotani Road, Mahim"
              src={mapEmbedSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-64 w-full border-0 [filter:sepia(0.25)_saturate(0.85)]"
            />
          </div>
          <a
            href={directionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-rust underline-offset-4 hover:underline"
          >
            <PinIcon width={16} height={16} /> Open in Google Maps
          </a>
        </div>

        <div className="lg:pt-2">
          <div data-reveal="up" className="frame-gold bg-ivory px-6 py-10 [--reveal-delay:0.2s] [--reveal-duration:1.4s] shadow-[0_40px_90px_-50px_rgb(59_36_24/0.6)] sm:px-10 sm:py-12">
            <h3 className="font-display text-[2.2rem] leading-tight text-cocoa">Request a call back</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-cocoa-soft">
              Leave your number and our sales team will call you about prices, floors and site visits.
            </p>
            <div className="mt-8">
              <EnquiryForm intent="general" source="contact-section" variant="section" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
