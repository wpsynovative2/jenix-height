"use client";

import { useEnquiry } from "@/components/enquiry/enquiry-provider";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { SITE, whatsappHref } from "@/lib/site";

/** Call / WhatsApp / Enquire bar on phones, and a WhatsApp button on larger screens. */
export function QuickActions() {
  const open = useEnquiry();

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-gold/40 bg-night/95 pb-[env(safe-area-inset-bottom)] text-ivory backdrop-blur md:hidden">
        <a href={`tel:${SITE.phones[0].tel}`} className="flex flex-col items-center gap-1 py-2.5 text-[12px]">
          <PhoneIcon width={19} height={19} className="text-gold-light" />
          Call
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 border-x border-ivory/10 py-2.5 text-[12px]"
        >
          <WhatsAppIcon width={19} height={19} className="text-gold-light" />
          WhatsApp
        </a>
        <button
          type="button"
          onClick={() => open({ intent: "general", source: "mobile-bar" })}
          className="m-1.5 rounded-md bg-rust text-[13px] font-medium"
        >
          Enquire now
        </button>
      </div>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed right-6 bottom-6 z-40 hidden size-14 items-center justify-center rounded-full bg-night text-ivory shadow-[0_12px_30px_-8px_rgb(29_20_17/0.6)] ring-1 ring-gold/60 transition hover:bg-rust md:flex"
      >
        <WhatsAppIcon width={26} height={26} />
      </a>
    </>
  );
}
