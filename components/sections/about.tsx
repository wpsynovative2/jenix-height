import Image from "next/image";

import directorPhoto from "@/public/images/about/amaan-afzal-masalawala.webp";
import jenixWhite from "@/public/images/brand/jenix-group-white.webp";
import { DirectorVideo } from "@/components/director-video";
import { headingClass } from "@/lib/ui";

const PRINCIPLES = ["Truth", "Commitment", "Sincerity"];

export function About() {
  return (
    <section id="about" className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div data-tone="dark" className="bg-rust-texture flex flex-col justify-between gap-14 px-7 py-20 text-ivory sm:px-12 lg:px-16 lg:py-28">
        <div data-reveal="up">
          <Image src={jenixWhite} alt="Jenix Group, building dreams" sizes="260px" className="h-auto w-56 sm:w-64" />
          <p className="mt-3 text-[13px] tracking-[0.3em] text-ivory/70 uppercase">Presents Jenix Heights</p>
        </div>

        <figure data-reveal="title" className="[--reveal-delay:0.15s] [--reveal-duration:1.5s]">
          <blockquote className="font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.2] font-light">
            “Luxury should never be an exclusive privilege; it should be an affordable reality for all.”
          </blockquote>
          <figcaption className="mt-6 text-sm text-ivory/75">Amaan Afzal Masalawala, Director</figcaption>
        </figure>

        <div data-reveal="zoom" className="[--reveal-delay:0.2s]">
          <DirectorVideo />
        </div>
      </div>

      <div className="bg-ivory px-7 py-20 sm:px-12 lg:px-20 lg:py-28">
        <h2 data-reveal="title" className={`${headingClass} max-w-xl text-cocoa-soft`}>Building homes, not just buildings</h2>

        <div className="mt-12 grid gap-10 xl:grid-cols-[minmax(0,17rem)_minmax(0,1fr)]">
          <figure>
            <div
              data-reveal="curtain"
              className="bg-[url(/images/textures/gold-foil.webp)] bg-cover p-[5px] shadow-[0_20px_50px_-25px_rgb(59_36_24/0.6)]"
            >
              <div className="overflow-hidden">
                <Image
                  src={directorPhoto}
                  alt="Amaan Afzal Masalawala at his desk"
                  sizes="(min-width: 1280px) 272px, (min-width: 640px) 420px, 90vw"
                  placeholder="blur"
                  className="block aspect-[4/3] h-auto w-full object-cover xl:aspect-[4/5]"
                />
              </div>
            </div>
            <figcaption data-reveal="up" className="mt-5 [--reveal-delay:0.4s]">
              <span className="block font-display text-xl text-cocoa">Mr. Amaan Afzal Masalawala</span>
              <span className="mt-1 block text-[13px] leading-relaxed text-cocoa-soft">
                Director, Jenix Group and Alif Constructions
              </span>
            </figcaption>
          </figure>

          <div data-reveal="up" className="max-w-[36rem] space-y-5 [--reveal-delay:0.2s] text-[15.5px] leading-[1.85] text-cocoa-soft md:text-base">
            <p>
              In 2001, Mr. Mohammed Afzal Masalawala founded Alif Constructions in South Mumbai with a simple yet
              profound vision: to build homes, not just buildings. He was more than a pioneer in real estate; he was a
              man of absolute integrity.
            </p>
            <p>
              His son Amaan now carries that legacy forward as Director of Jenix Group and Alif Constructions. Jenix
              Heights is their landmark residential project in the heart of Mahim West: sea-view residences with
              world-class amenities, at prices that remain genuinely achievable.
            </p>

            <div className="pt-6">
              <p className="text-[13px] text-cocoa-soft">The three principles every project is built on</p>
              <ul
                data-reveal="stagger"
                className="mt-4 grid grid-cols-3 border-y border-gold/40 [--reveal-child:reveal-zoom] [--reveal-delay:0.3s] [--reveal-step:0.18s]"
              >
                {PRINCIPLES.map((principle, i) => (
                  <li
                    key={principle}
                    className={`px-1 py-5 text-center font-display text-[clamp(1.1rem,1.5vw,1.4rem)] text-rust ${
                      i > 0 ? "border-l border-gold/40" : ""
                    }`}
                  >
                    {principle}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
