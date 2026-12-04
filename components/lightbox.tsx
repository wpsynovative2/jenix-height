"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef } from "react";

import { ChevronIcon, CloseIcon } from "@/components/icons";

export type LightboxItem = { image: StaticImageData; alt: string; caption?: string };

type Props = {
  items: LightboxItem[];
  /** index of the open item, or null when closed */
  index: number | null;
  onIndexChange: (index: number | null) => void;
  /** lets wide drawings (floor plans) be panned on small screens instead of shrinking */
  pannable?: boolean;
};

export function Lightbox({ items, index, onIndexChange, pannable = false }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isOpen = index !== null;
  const item = isOpen ? items[index] : null;
  const many = items.length > 1;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const step = (delta: number) => {
    if (index === null) return;
    onIndexChange((index + delta + items.length) % items.length);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={item?.alt ?? "Image viewer"}
      onClose={() => onIndexChange(null)}
      onKeyDown={(event) => {
        if (!many) return;
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onIndexChange(null);
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-night/92"
    >
      {item && (
        <div
          className="flex h-full flex-col"
          onClick={(event) => {
            if (event.target === event.currentTarget) onIndexChange(null);
          }}
        >
          <div className="flex items-center justify-between px-4 py-3 text-ivory sm:px-6">
            <p className="text-sm text-ivory/70" aria-live="polite">
              {many ? `${(index ?? 0) + 1} of ${items.length}` : ""}
            </p>
            <button
              type="button"
              onClick={() => onIndexChange(null)}
              className="rounded-full p-2 text-ivory/80 transition hover:bg-ivory/10 hover:text-ivory"
              aria-label="Close viewer"
              autoFocus
            >
              <CloseIcon width={24} height={24} />
            </button>
          </div>

          <div
            className={`relative min-h-0 flex-1 ${pannable ? "overflow-auto overscroll-contain" : "overflow-hidden"}`}
            onClick={(event) => {
              if (event.target === event.currentTarget) onIndexChange(null);
            }}
          >
            {pannable ? (
              <div className="flex min-h-full min-w-max items-center justify-center p-4 sm:min-w-0">
                <Image
                  key={item.image.src}
                  src={item.image}
                  alt={item.alt}
                  sizes="(min-width: 640px) 95vw, 1600px"
                  className="h-auto w-[1600px] max-w-none rounded-sm sm:max-h-[78vh] sm:w-auto sm:max-w-full"
                />
              </div>
            ) : (
              <Image
                key={item.image.src}
                src={item.image}
                alt={item.alt}
                fill
                sizes="100vw"
                className="object-contain p-2 sm:p-8"
              />
            )}
          </div>

          <div className="flex min-h-16 items-center justify-between gap-4 px-4 pb-4 sm:px-6">
            {many ? (
              <button
                type="button"
                onClick={() => step(-1)}
                className="rounded-full border border-ivory/30 p-3 text-ivory transition hover:bg-ivory/10"
                aria-label="Previous image"
              >
                <ChevronIcon direction="left" />
              </button>
            ) : (
              <span />
            )}
            <p className="text-center text-sm text-ivory/80">{item.caption ?? item.alt}</p>
            {many ? (
              <button
                type="button"
                onClick={() => step(1)}
                className="rounded-full border border-ivory/30 p-3 text-ivory transition hover:bg-ivory/10"
                aria-label="Next image"
              >
                <ChevronIcon direction="right" />
              </button>
            ) : (
              <span />
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
