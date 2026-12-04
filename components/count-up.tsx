"use client";

import { useEffect, useRef, useState } from "react";

const DURATION = 1800;
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - 2 ** (-10 * t));

/** Replace every number in `value` with that number scaled by `progress`, keeping its decimals. */
function scaled(value: string, progress: number) {
  return value.replace(/\d+(?:\.\d+)?/g, (match) => {
    const decimals = match.split(".")[1]?.length ?? 0;
    return (Number(match) * progress).toFixed(decimals);
  });
}

/**
 * Text whose numbers count up from zero when the nearest data-reveal ancestor
 * is revealed. The server renders the final value; on screen at load, with
 * reduced motion or without JavaScript, it simply stays there.
 */
export function CountUp({ value, delay = 250 }: { value: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(value);

  useEffect(() => {
    const el = ref.current;
    const host = el?.closest("[data-reveal]");
    if (!el || !host) return;

    let frame = 0;
    let timer = 0;
    let watcher: MutationObserver | undefined;

    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / DURATION);
        setText(scaled(value, easeOutExpo(t)));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    // Wait a frame so the page's motion script has decided what is already on screen.
    frame = requestAnimationFrame(() => {
      if (!document.documentElement.hasAttribute("data-motion") || host.hasAttribute("data-shown")) return;
      setText(scaled(value, 0));
      watcher = new MutationObserver(() => {
        if (host.getAttribute("data-shown") !== "in") return;
        watcher?.disconnect();
        timer = window.setTimeout(run, delay);
      });
      watcher.observe(host, { attributes: true, attributeFilter: ["data-shown"] });
    });

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      watcher?.disconnect();
    };
  }, [value, delay]);

  return <span ref={ref}>{text}</span>;
}
