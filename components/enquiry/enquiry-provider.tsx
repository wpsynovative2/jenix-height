"use client";

import Image from "next/image";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

import { EnquiryForm } from "@/components/enquiry/enquiry-form";
import { CloseIcon } from "@/components/icons";
import { IMAGES } from "@/lib/content";
import { captureAttribution, downloadBrochure, hasLead } from "@/lib/lead-client";
import { SITE } from "@/lib/site";
import type { Intent } from "@/lib/validation";

export type EnquiryRequest = {
  intent?: Intent;
  source: string;
  configuration?: string;
  context?: string;
};

type OpenRequest = EnquiryRequest & { intent: Intent; key: number };

const EnquiryContext = createContext<((request: EnquiryRequest) => void) | null>(null);

export function useEnquiry() {
  const open = useContext(EnquiryContext);
  if (!open) throw new Error("useEnquiry must be used inside <EnquiryProvider>");
  return open;
}

const COPY: Record<Intent, { title: string; text: string }> = {
  general: {
    title: "Enquire about Jenix Heights",
    text: "Share your details and our sales team will call you back.",
  },
  brochure: {
    title: "Download the brochure",
    text: "Share your details and the brochure will download straight away.",
  },
  price: {
    title: "Get the current price",
    text: "Prices depend on the floor and layout. Share your details and we'll call you with the latest price.",
  },
  visit: {
    title: "Book a site visit",
    text: "Tell us when suits you and we'll confirm your visit to the site office by phone.",
  },
};

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [request, setRequest] = useState<OpenRequest | null>(null);
  const counter = useRef(0);

  const open = useCallback((next: EnquiryRequest) => {
    const intent = next.intent ?? "general";
    // Visitors who already left their details get the brochure without a second form.
    if (intent === "brochure" && hasLead()) {
      downloadBrochure();
      return;
    }
    counter.current += 1;
    setRequest({ ...next, intent, key: counter.current });
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (request && dialog && !dialog.open) dialog.showModal();
  }, [request]);

  useEffect(() => {
    captureAttribution();
  }, []);

  // Open the form once per visit after a pause, unless the visitor is busy or already enquired.
  useEffect(() => {
    const delay = SITE.autoEnquiryDelaySeconds;
    if (!delay) return;
    let shown = false;
    try {
      shown = sessionStorage.getItem("jh_auto_enquiry") === "1";
    } catch {}
    if (shown || hasLead()) return;

    const timer = window.setTimeout(() => {
      const busy = document.querySelector("dialog[open]") || document.activeElement?.closest("form");
      if (busy || hasLead()) return;
      try {
        sessionStorage.setItem("jh_auto_enquiry", "1");
      } catch {}
      open({ intent: "general", source: "timed-popup" });
    }, delay * 1000);
    return () => window.clearTimeout(timer);
  }, [open]);

  const close = () => dialogRef.current?.close();
  const copy = request ? COPY[request.intent] : COPY.general;

  return (
    <EnquiryContext value={open}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby="enquiry-title"
        onClose={() => setRequest(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-3xl overflow-hidden rounded-xl bg-ivory p-0 shadow-2xl"
      >
        {request && (
          <div key={request.key} className="grid max-h-[calc(100dvh-1.5rem)] md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]">
            <div className="relative hidden md:block">
              <Image
                src={IMAGES.nightFacade}
                alt=""
                fill
                sizes="240px"
                className="object-cover object-[50%_30%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/10 to-transparent" />
              <p className="absolute inset-x-6 bottom-7 font-display text-2xl leading-snug text-ivory">
                Premium living, elevated in Mahim West.
              </p>
            </div>

            <div className="overflow-y-auto px-6 pt-7 pb-8 sm:px-9">
              <div className="flex items-start justify-between gap-4">
                <h2 id="enquiry-title" className="font-display text-[1.9rem] leading-tight text-cocoa">
                  {copy.title}
                </h2>
                <button
                  type="button"
                  onClick={close}
                  className="-mt-1 -mr-2 rounded-full p-2 text-cocoa-soft transition hover:bg-cocoa/5 hover:text-cocoa"
                  aria-label="Close"
                >
                  <CloseIcon width={22} height={22} />
                </button>
              </div>
              <p className="mt-2 text-[15px] leading-relaxed text-cocoa-soft">{copy.text}</p>
              {request.context && (
                <p className="mt-4 inline-block rounded-full border border-gold/50 px-3.5 py-1 text-[13px] text-cocoa">
                  {request.context}
                </p>
              )}
              <div className="mt-6">
                <EnquiryForm
                  intent={request.intent}
                  source={request.source}
                  configuration={request.configuration}
                  context={request.context}
                  variant="modal"
                />
              </div>
            </div>
          </div>
        )}
      </dialog>
    </EnquiryContext>
  );
}
