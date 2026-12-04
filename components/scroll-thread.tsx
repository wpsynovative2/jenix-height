"use client";

import { useEffect, useId, useRef, useState } from "react";

const WIDTH = 36;
const AMPLITUDE = 11;
const PERIOD = 1100; // px of page height per full wave
const TIP = 0.62; // the drawn thread ends this far down the screen
const BLEND = 48; // px over which the colour changes at a section edge

/** Deep gold reads on the silk and ivory sections, bright gold on rust and night. */
const ON_LIGHT = "#a27631";
const ON_DARK = "#e9cd8a";

type Band = [top: number, bottom: number];

/** Two strands that cross and part, like the lit curves running up the façade. */
function strand(height: number, phase: 1 | -1) {
  const mid = WIDTH / 2;
  const half = PERIOD / 2;
  let d = `M${mid} 0`;
  for (let y = 0, i = 0; y < height; y += half, i++) {
    const dir = (i % 2 === 0 ? 1 : -1) * phase;
    const peak = mid + dir * AMPLITUDE;
    d += ` C${peak} ${y + half * 0.3} ${peak} ${y + half * 0.7} ${mid} ${y + half}`;
  }
  return d;
}

/**
 * A fine gold thread down the left margin that draws itself as the page is
 * read: the brochure's "continuous movement of life" made literal. Its tip
 * always sits at the same point on screen, so it is present in every section;
 * it turns brighter over the dark sections (marked data-tone="dark").
 * Decorative only; shown on wide screens where the margin exists.
 */
export function ScrollThread() {
  const uid = useId().replace(/[^\w-]/g, ""); // safe inside url(#…)
  const wrapper = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [layout, setLayout] = useState<{ height: number; dark: Band[] }>({ height: 0, dark: [] });

  // Measure the page: its height, and where the dark sections cross the thread.
  useEffect(() => {
    const host = wrapper.current;
    const main = host?.parentElement;
    if (!host || !main) return;

    const measure = () => {
      if (!host.offsetParent) return; // hidden below the breakpoint
      const origin = main.getBoundingClientRect().top;
      const x = host.getBoundingClientRect().left + WIDTH / 2;
      const bands = Array.from(main.querySelectorAll<HTMLElement>("[data-tone='dark']"))
        .map((el) => el.getBoundingClientRect())
        .filter((r) => r.height > 0 && r.left <= x && r.right >= x)
        .map((r): Band => [r.top - origin, r.bottom - origin])
        .sort((a, b) => a[0] - b[0]);
      // Dark sections that touch become one band, so the colour doesn't flicker between them.
      const dark: Band[] = [];
      for (const band of bands) {
        const last = dark.at(-1);
        if (last && band[0] - last[1] < BLEND) last[1] = Math.max(last[1], band[1]);
        else dark.push([...band]);
      }
      setLayout({ height: main.scrollHeight, dark });
    };

    const observer = new ResizeObserver(measure);
    observer.observe(main);
    return () => observer.disconnect();
  }, []);

  // Draw to the tip on every scroll frame.
  useEffect(() => {
    const svg = svgRef.current;
    const host = wrapper.current;
    if (!svg || !host || !layout.height) return;

    const drawn = Array.from(svg.querySelectorAll<SVGPathElement>("[data-drawn]"));
    const heads = Array.from(svg.querySelectorAll<SVGGElement>("[data-head]"));
    const lengths = drawn.map((path) => path.getTotalLength());
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDark = (y: number) => layout.dark.some(([top, bottom]) => y >= top && y <= bottom);

    let frame = 0;
    const update = () => {
      frame = 0;
      const top = host.getBoundingClientRect().top;
      const tipY = reduce ? layout.height : window.innerHeight * TIP - top;
      const progress = Math.min(1, Math.max(0, tipY / layout.height));
      drawn.forEach((path, i) => {
        path.style.strokeDashoffset = String(1 - progress);
        const point = path.getPointAtLength(lengths[i] * progress);
        const head = heads[i];
        head.setAttribute("transform", `translate(${point.x} ${point.y})`);
        head.style.opacity = progress > 0 && progress < 1 ? "1" : "0";
        head.style.color = isDark(point.y) ? ON_DARK : ON_LIGHT;
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [layout]);

  const { height, dark } = layout;

  // Colour bands, blended over BLEND px at each section edge.
  const startsDark = dark.some(([top]) => top <= 0);
  const stops: { offset: number; color: string }[] = [{ offset: 0, color: startsDark ? ON_DARK : ON_LIGHT }];
  for (const [top, bottom] of dark) {
    if (top > 0) stops.push({ offset: top - BLEND / 2, color: ON_LIGHT }, { offset: top + BLEND / 2, color: ON_DARK });
    stops.push({ offset: bottom - BLEND / 2, color: ON_DARK }, { offset: bottom + BLEND / 2, color: ON_LIGHT });
  }
  const gradientStops = stops
    .map((stop) => ({ ...stop, offset: Math.min(1, Math.max(0, stop.offset / (height || 1))) }))
    .sort((a, b) => a.offset - b.offset);

  const paths = [strand(height, 1), strand(height, -1)];
  const gradient = `thread-${uid}`;
  const halo = `thread-halo-${uid}`;

  return (
    <div
      ref={wrapper}
      aria-hidden="true"
      // Sits just outside the header's logo, which lines up with the wider header container on 2xl screens.
      className="pointer-events-none absolute top-0 bottom-0 left-[max(10px,calc((100vw-1400px)/2-8px))] z-30 hidden w-9 xl:block 2xl:left-[max(4px,calc((100vw-1640px)/2))]"
    >
      {height > 0 && (
        <svg
          ref={svgRef}
          width={WIDTH}
          height={height}
          viewBox={`0 0 ${WIDTH} ${height}`}
          fill="none"
          className="block overflow-visible"
        >
          <defs>
            <linearGradient id={gradient} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={height}>
              {gradientStops.map((stop, i) => (
                <stop key={i} offset={stop.offset} stopColor={stop.color} />
              ))}
            </linearGradient>
            <radialGradient id={halo}>
              <stop offset="0" stopColor="currentColor" stopOpacity="0.4" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* The path still to come, barely there */}
          {paths.map((d, i) => (
            <path key={`track-${i}`} d={d} stroke={`url(#${gradient})`} strokeOpacity={0.16} strokeWidth={1} />
          ))}

          {/* The thread drawn so far */}
          {paths.map((d, i) => (
            <path
              key={`drawn-${i}`}
              data-drawn=""
              d={d}
              pathLength={1}
              strokeDasharray="1 1"
              strokeDashoffset={1}
              stroke={`url(#${gradient})`}
              strokeOpacity={i === 0 ? 0.95 : 0.6}
              strokeWidth={i === 0 ? 1.25 : 1}
            />
          ))}

          {/* A point of light at the tip of each strand */}
          {paths.map((_, i) => (
            <g key={`head-${i}`} data-head="" className="opacity-0 transition-[opacity,color] duration-500">
              <circle r={i === 0 ? 9 : 7} fill={`url(#${halo})`} />
              <circle r={i === 0 ? 2.2 : 1.6} fill="currentColor" />
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}
