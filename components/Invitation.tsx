"use client";

import { PHOTOS, srcSet } from "@/lib/photos";
import { Rise, Words } from "@/components/ui/Reveal";
import { RequestForm } from "@/components/RequestForm";

export function Invitation() {
  return (
    <section id="request" className="relative scroll-mt-16 overflow-hidden bg-[#3a3f3a] text-[#f2f3ee]">
      <img src={PHOTOS.dusk.src} srcSet={srcSet(PHOTOS.dusk.id)} sizes="100vw" loading="lazy" decoding="async" alt={PHOTOS.dusk.alt} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,32,26,0.2),rgba(20,32,26,0.75))]" />
      <div className="relative mx-auto flex max-w-[1600px] flex-col px-6 pb-16 pt-32 sm:px-10 lg:pt-40">
        <div className="grid grid-cols-1 items-end gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow text-[#f2f3ee]/70">An invitation</p>
            <h2 className="display mt-6 max-w-4xl text-5xl leading-[0.98] sm:text-7xl lg:text-[5.4rem]">
              <Words text="Stay until you" />
              <br />
              <Words italic="lose track of time." delay={0.2} />
            </h2>
            <Rise delay={0.4} className="mt-8 max-w-sm text-[15px] leading-relaxed text-[#f2f3ee]/85">
              Eleven rooms in the Cascade foothills. We open the calendar a season at a time, and the quiet months go
              first.
            </Rise>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 xl:col-span-5 xl:col-start-8">
            <RequestForm />
          </div>
        </div>
        <div className="mt-20 flex flex-col gap-2 border-t border-white/15 pt-6 text-[11px] text-[#f2f3ee]/75 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-3xl">
            Vesper is a fictional retreat made as a design study: prices, guest notes and details are sample content, and
            the form sends nothing.
            <span className="mt-1 flex flex-wrap items-center gap-x-3">
              <span>Photographs on Pexels:</span>
              {Object.values(PHOTOS).map((p) => (
                <a
                  key={p.id}
                  href={p.page}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center underline decoration-white/30 underline-offset-4 hover:decoration-white"
                >
                  {p.name}
                </a>
              ))}
            </span>
          </div>
          <span className="eyebrow">The art of a slower stay</span>
        </div>
      </div>
    </section>
  );
}
