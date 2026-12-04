/**
 * The "JH" monogram from the brochure cover. Rendered as a CSS mask so it
 * takes the current text colour and stays crisp on any background.
 */
export function Monogram({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{
        maskImage: "url(/images/brand/jh-monogram.png)",
        WebkitMaskImage: "url(/images/brand/jh-monogram.png)",
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
      }}
    />
  );
}
