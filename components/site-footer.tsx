import Image from "next/image";

import alifLogo from "@/public/images/brand/alif-constructions.webp";
import jenixGroupLogo from "@/public/images/brand/jenix-group-gold.webp";
import urbanexLogo from "@/public/images/brand/urbanex-estate-gold.webp";
import jhLogoBox from "@/public/images/brand/jh-logo-box.png";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { DISCLAIMER, NAV_LINKS, SITE } from "@/lib/site";

const PARTNERS = [
  { role: "Project by", logo: jenixGroupLogo, alt: "Jenix Group", className: "h-11 w-auto" },
  { role: "Construction by", logo: alifLogo, alt: "Alif Constructions", className: "h-16 w-auto" },
  { role: "Marketed by", logo: urbanexLogo, alt: "Urbanex Estate", className: "h-16 w-auto" },
];

export function SiteFooter() {
  return (
    <footer className="bg-rust-texture text-ivory">
      <div className="border-b border-ivory/15 px-6 py-16 text-center md:py-20">
        <p data-reveal="title" className="tracked mx-auto max-w-3xl text-[clamp(1rem,1.8vw,1.35rem)] leading-relaxed font-light">
          Thank you for sharing a moment with our vision
        </p>
        <p data-reveal="up" className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-ivory/75 [--reveal-delay:0.25s]">
          We look forward to welcoming you to a home where your own story can unfold.
        </p>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 md:px-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.8fr)_minmax(0,1fr)]">
        <div>
          <Image src={jhLogoBox} alt="Jenix Heights, premium living elevated" sizes="176px" className="h-auto w-44" />
        </div>

        <nav aria-label="Footer">
          <p className="text-[13px] font-medium tracking-[0.04em] text-gold-light">Explore</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[14.5px] text-ivory/85">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className="transition-colors hover:text-ivory">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#gallery" className="transition-colors hover:text-ivory">
                Gallery
              </a>
            </li>
            <li>
              <EnquiryButton intent="brochure" source="footer" className="text-left transition-colors hover:text-ivory">
                Brochure
              </EnquiryButton>
            </li>
          </ul>
        </nav>

        <div className="space-y-6 text-[14.5px] leading-relaxed text-ivory/85">
          <div>
            <p className="text-[13px] font-medium tracking-[0.04em] text-gold-light">Call</p>
            <p className="mt-2">
              {SITE.phones.map((phone, i) => (
                <span key={phone.tel}>
                  {i > 0 && <span aria-hidden="true"> / </span>}
                  <a href={`tel:${phone.tel}`} className="transition-colors hover:text-ivory">
                    {phone.display}
                  </a>
                </span>
              ))}
            </p>
          </div>
          <address className="not-italic">
            <p className="text-[13px] font-medium tracking-[0.04em] text-gold-light">{SITE.siteOffice.label}</p>
            <p className="mt-2">{SITE.siteOffice.lines.join(", ")}</p>
          </address>
          <address className="not-italic">
            <p className="text-[13px] font-medium tracking-[0.04em] text-gold-light">{SITE.corporateOffice.label}</p>
            <p className="mt-2">{SITE.corporateOffice.lines.join(", ")}</p>
          </address>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <ul
          data-reveal="stagger"
          className="grid grid-cols-1 gap-10 border-y border-ivory/15 py-12 [--reveal-child:reveal-zoom] [--reveal-step:0.15s] sm:grid-cols-3 sm:gap-6"
        >
          {PARTNERS.map((partner, i) => (
            <li
              key={partner.role}
              className={`flex flex-col items-center gap-4 ${i > 0 ? "sm:border-l sm:border-ivory/15" : ""}`}
            >
              <p className="text-[12px] tracking-[0.24em] text-ivory/70 uppercase">{partner.role}</p>
              <Image src={partner.logo} alt={partner.alt} sizes="200px" className={partner.className} />
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto max-w-7xl space-y-4 px-6 pt-10 pb-28 text-[12px] leading-relaxed text-ivory/60 md:px-10 md:pb-12">
        <p className="text-[13px] text-ivory/80">
          MahaRERA registration no.: {SITE.reraNumber || "to be updated"}. Available at{" "}
          <a href={SITE.reraWebsite} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
            maharera.maharashtra.gov.in
          </a>
          .
        </p>
        <p>Disclaimer: {DISCLAIMER}</p>
        <p>© Jenix Group. All rights reserved.</p>
      </div>
    </footer>
  );
}
