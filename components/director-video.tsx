"use client";

import Image from "next/image";
import { useRef } from "react";

import poster from "@/public/images/about/director-video-poster.jpg";
import { CloseIcon, PlayIcon } from "@/components/icons";

export function DirectorVideo() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const openVideo = () => {
    dialogRef.current?.showModal();
    videoRef.current?.play().catch(() => {
      // autoplay with sound can be blocked; the controls stay available
    });
  };
  const closeVideo = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={openVideo}
        className="group flex items-center gap-5 text-left"
        aria-label="Play a one-minute video message from Amaan Afzal Masalawala"
      >
        <span className="relative block aspect-[9/16] w-24 shrink-0 overflow-hidden rounded-md ring-1 ring-gold-light/50 sm:w-28">
          <Image src={poster} alt="" fill sizes="112px" className="object-cover transition duration-700 group-hover:scale-105" />
          <span className="absolute inset-0 flex items-center justify-center bg-night/30 transition group-hover:bg-night/15">
            <span className="flex size-11 items-center justify-center rounded-full bg-ivory/90 text-rust shadow-lg">
              <PlayIcon width={18} height={18} className="translate-x-px" />
            </span>
          </span>
        </span>
        <span>
          <span className="block font-display text-2xl leading-tight text-ivory">Hear it from Amaan</span>
          <span className="mt-1.5 block text-sm text-ivory/75">A one-minute message from our director</span>
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Video message from Amaan Afzal Masalawala"
        onClose={() => videoRef.current?.pause()}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeVideo();
        }}
        className="m-auto w-[min(92vw,calc(86dvh*9/16))] overflow-visible bg-transparent p-0"
      >
        <button
          type="button"
          onClick={closeVideo}
          className="absolute -top-12 right-0 rounded-full p-2 text-ivory/85 transition hover:bg-ivory/10 hover:text-ivory"
          aria-label="Close video"
        >
          <CloseIcon width={24} height={24} />
        </button>
        <video
          ref={videoRef}
          src="/video/director-message.mp4"
          poster={poster.src}
          controls
          playsInline
          preload="none"
          className="aspect-[9/16] w-full rounded-lg bg-night"
        />
      </dialog>
    </>
  );
}
