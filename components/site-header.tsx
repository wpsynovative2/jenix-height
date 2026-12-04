"use client";

import { useEffect, useRef, useState } from "react";

import { useEnquiry } from "@/components/enquiry/enquiry-provider";
import { CloseIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { Monogram } from "@/components/monogram";
import { NAV_LINKS, SITE, whatsappHref } from "@/lib/site";
import { btn } from "@/lib/ui";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const menuRef = useRef<HTMLDialogElement>(null);
  const open = useEnquiry();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav link for the section in the middle of the screen.
  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => menuRef.current?.close();
  const solid = scrolled;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 animate-header-in transition-[background-color,box-shadow,color] duration-500 ${
          solid
            ? "bg-ivory/92 text-cocoa shadow-[0_1px_0_rgb(185_138_62/0.35)] backdrop-blur-md"
            : "bg-gradient-to-b from-night/55 to-transparent text-ivory"
        }`}
      >
        {/* Wider than the page content on large screens, so logo, links and actions each get room to breathe. */}
        <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between gap-6 px-5 lg:gap-10 lg:px-10 2xl:max-w-[1640px]">
          <a href="#top" className="flex items-center gap-3" aria-label="Jenix Heights, back to top">
            <Monogram className={`h-9 w-[41px] ${solid ? "text-gold" : "text-gold-light"}`} />
            <span className="font-display text-[1.15rem] font-semibold tracking-[0.14em] whitespace-nowrap uppercase">Jenix Heights</span>
          </a>

          <nav aria-label="Sections" className="hidden xl:block">
            <ul className="flex items-center gap-6 2xl:gap-8">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={active === link.id ? "true" : undefined}
                    className="relative py-2 text-[12.5px] font-medium tracking-[0.04em] whitespace-nowrap opacity-85 transition-opacity hover:opacity-100 aria-[current=true]:opacity-100 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-500 aria-[current=true]:after:scale-x-100"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={`tel:${SITE.phones[0].tel}`}
              className="hidden items-center gap-2 px-2 text-[13px] font-medium tracking-[0.04em] whitespace-nowrap lg:flex xl:hidden 2xl:flex"
            >
              <PhoneIcon width={16} height={16} />
              {SITE.phones[0].display}
            </a>
            <div className="hidden sm:block">
              <button
                type="button"
                onClick={() => open({ intent: "general", source: "header" })}
                className={`${solid ? btn.primary : btn.light} px-5! py-2.5!`}
              >
                Enquire now
              </button>
            </div>
            <button
              type="button"
              onClick={() => menuRef.current?.showModal()}
              className="rounded-full p-2.5 transition hover:bg-current/10 xl:hidden"
              aria-label="Open menu"
            >
              <MenuIcon width={24} height={24} />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={menuRef}
        aria-label="Menu"
        className="m-0 ml-auto h-dvh max-h-none w-full max-w-md bg-rust-texture p-0 text-ivory"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
      >
        <div className="flex h-full flex-col px-7 pt-5 pb-8">
          <div className="flex items-center justify-between">
            <Monogram className="h-9 w-[41px] text-gold-light" />
            <button
              type="button"
              onClick={closeMenu}
              className="rounded-full p-2.5 transition hover:bg-ivory/10"
              aria-label="Close menu"
              autoFocus
            >
              <CloseIcon width={24} height={24} />
            </button>
          </div>
          <nav aria-label="Sections" className="mt-[2.5dvh] flex-1 overflow-y-auto">
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={closeMenu}
                    className="block border-b border-ivory/15 py-[clamp(0.45rem,1.4dvh,0.9rem)] font-display text-[clamp(1.35rem,3.4dvh,1.75rem)] leading-tight transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-6 grid gap-3">
            <button
              type="button"
              className={btn.light}
              onClick={() => {
                closeMenu();
                open({ intent: "general", source: "mobile-menu" });
              }}
            >
              Enquire now
            </button>
            <div className="grid grid-cols-2 gap-3">
              <a href={`tel:${SITE.phones[0].tel}`} className={`${btn.outlineLight} gap-2! px-3!`}>
                <PhoneIcon width={16} height={16} /> Call
              </a>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={`${btn.outlineLight} gap-2! px-3!`}>
                <WhatsAppIcon width={16} height={16} /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
