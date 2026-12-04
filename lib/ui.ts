/** Shared class strings so buttons look the same wherever they are rendered. */
const btnBase =
  "inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-[14px] font-medium tracking-[0.02em] whitespace-nowrap transition-colors duration-300 [&_svg]:shrink-0 disabled:cursor-not-allowed disabled:opacity-60";

export const btn = {
  primary: `${btnBase} bg-rust text-ivory hover:bg-rust-600`,
  outline: `${btnBase} border border-gold/70 text-cocoa hover:border-gold hover:bg-gold/10`,
  light: `${btnBase} bg-ivory text-rust hover:bg-white`,
  outlineLight: `${btnBase} border border-ivory/45 text-ivory hover:border-ivory hover:bg-ivory/10`,
  gold: `${btnBase} bg-gold-light text-night hover:bg-[#ecd197]`,
} as const;

/** The brochure's section heading voice: thin wide-tracked capitals. */
export const headingClass = "tracked font-light leading-[1.45] text-[clamp(1.3rem,2.3vw,2rem)]";

export const bodyClass = "text-[15.5px] leading-[1.8] md:text-base";
