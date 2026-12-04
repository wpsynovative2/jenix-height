"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

/**
 * Page-wide motion, mounted once:
 * - Lenis smooth scrolling for mouse wheels and trackpads (touch stays native),
 *   with in-page links gliding to their section.
 * - Scroll reveals for every element marked data-reveal (styles in globals.css).
 * Nothing runs for visitors who ask for reduced motion.
 */
export function Motion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;

    // ---------- smooth scrolling ----------
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.085,
      // Dialogs (enquiry form, menu, lightbox) scroll natively.
      prevent: (node) => node.nodeName === "DIALOG",
    });

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      // Keyboard activation: let the browser jump so focus moves with it.
      if (event.detail === 0) return;
      const link = (event.target as Element | null)?.closest?.("a[href^='#']");
      const hash = link?.getAttribute("href");
      if (!hash || hash.length < 2) return;
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!target) return;
      event.preventDefault();
      // Longer trips take a little longer, eased in and out so the page never lurches.
      const distance = Math.abs(target.getBoundingClientRect().top);
      lenis.scrollTo(target, {
        duration: Math.min(2.2, Math.max(1, 0.8 + distance / 4000)),
        easing: (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2),
      });
      history.pushState(null, "", hash);
    };
    window.addEventListener("click", onClick);

    // Hold the page still while a modal dialog is open.
    const syncDialogs = () => {
      if (document.querySelector("dialog[open]")) lenis.stop();
      else lenis.start();
    };

    // ---------- reveals ----------
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-shown", "in");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );

    const arm = (el: Element, onLoad: boolean) => {
      if (el.hasAttribute("data-shown")) return;
      // Anything already on screen (or scrolled past) when the page loads stays as rendered.
      if (onLoad && el.getBoundingClientRect().top < window.innerHeight * 0.88) {
        el.setAttribute("data-shown", "now");
        return;
      }
      observer.observe(el);
    };

    document.querySelectorAll("[data-reveal]").forEach((el) => arm(el, true));
    root.setAttribute("data-motion", "");

    // Content that appears later (gallery filters, layout tabs) reveals as it arrives.
    const mutations = new MutationObserver((records) => {
      let dialogsChanged = false;
      for (const record of records) {
        if (record.type === "attributes") {
          dialogsChanged = true;
          continue;
        }
        record.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches("[data-reveal]")) arm(node, false);
          node.querySelectorAll("[data-reveal]").forEach((el) => arm(el, false));
        });
      }
      if (dialogsChanged) syncDialogs();
    });
    mutations.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["open"] });

    return () => {
      window.removeEventListener("click", onClick);
      mutations.disconnect();
      observer.disconnect();
      lenis.destroy();
      root.removeAttribute("data-motion");
    };
  }, []);

  return null;
}
