"use client";

import { Rise, Words } from "@/components/ui/Reveal";

const STAYS = [
  {
    name: "A lake room",
    price: "$340",
    unit: "/ night, for two",
    min: "3 nights minimum",
    note: "Seven rooms at water level, each with a wide window onto the lake and a desk for your laptop.",
    points: ["Up to 2 guests", "Window onto the morning mist", "Best for a first visit"],
  },
  {
    name: "The loft with the long view",
    price: "$460",
    unit: "/ night, for two",
    min: "3 nights minimum",
    note: "Four rooms under the roof, with a window seat facing west. The last light reaches them first.",
    points: ["Up to 2 guests", "Window seat and reading lamp", "West-facing, for the evening light"],
    featured: true,
  },
  {
    name: "The slow week",
    price: "$2,950",
    unit: "for two, six nights",
    min: "Sunday to Saturday, four times a season",
    note: "A lake room for the week, plus a one-to-one portfolio session and five of your images printed on cotton rag.",
    points: ["Up to 2 guests", "Portfolio session with a guide", "Five prints to take home"],
  },
];

const INCLUDED = [
  ["All meals", "Breakfast when you wake, a packed lunch, and dinner at the long table."],
  ["Guided photo walks", "At first and last light, every day, in groups of six or fewer."],
  ["The gear room", "Lenses, tripods, ND filters and rain covers on loan. Bring one camera; we have the rest."],
  ["An editing studio", "Calibrated screens and a print station for the hours when it rains."],
  ["Sauna and the lake", "A wood-fired sauna on the shore and a dock for cold mornings."],
] as const;

// What a stay costs and what comes with it. Gentle, but plain about the numbers.
export function Stays() {
  return (
    <section id="stays" className="scroll-mt-20 bg-[#e7ebdf] text-[#1f3328]">
      <div className="mx-auto max-w-[1600px] px-6 py-28 sm:px-10 lg:py-40">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow text-[#1f3328]/60">Stays &amp; prices</p>
            <h2 className="display mt-6 text-5xl leading-[0.98] sm:text-6xl lg:text-[4.6rem]">
              <Words text="Three ways" />
              <br />
              <Words text="to" italic="stay a while." delay={0.15} />
            </h2>
          </div>
          <Rise delay={0.2} className="max-w-sm text-[15px] leading-relaxed text-[#1f3328]/75">
            Every stay is at least three nights, because the first day is for arriving and the light needs time to
            show you the lake. Prices include everything below, for two people sharing.
          </Rise>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {STAYS.map((s, i) => (
            <Rise key={s.name} delay={i * 0.1}>
              <article
                className={`flex h-full flex-col border p-7 sm:p-8 ${
                  s.featured ? "border-[#1f3328] bg-[#1f3328] text-[#eef0e8]" : "border-[#1f3328]/20 bg-[#eef0e8]"
                }`}
              >
                <p className={`eyebrow ${s.featured ? "text-[#eef0e8]/65" : "text-[#1f3328]/55"}`}>{s.min}</p>
                <h3 className="display mt-4 text-3xl sm:text-[2.1rem]">{s.name}</h3>
                <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
                  <span className={`text-[12px] ${s.featured ? "text-[#eef0e8]/70" : "text-[#1f3328]/60"}`}>from</span>
                  <span className="display text-5xl">{s.price}</span>
                  <span className={`text-[12px] ${s.featured ? "text-[#eef0e8]/70" : "text-[#1f3328]/60"}`}>{s.unit}</span>
                </p>
                <p className={`mt-5 text-[14px] leading-relaxed ${s.featured ? "text-[#eef0e8]/80" : "text-[#1f3328]/75"}`}>{s.note}</p>
                <ul className={`mt-6 space-y-2 border-t pt-6 text-[13px] ${s.featured ? "border-[#eef0e8]/20" : "border-[#1f3328]/15"}`}>
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span aria-hidden className="opacity-50">—</span>
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="min-h-8 flex-1" />
                <a
                  href="#request"
                  data-stay={s.name}
                  className={`inline-flex min-h-11 items-center justify-center rounded-full border px-6 text-[13px] font-medium transition ${
                    s.featured
                      ? "border-[#eef0e8] bg-[#eef0e8] text-[#1f3328] hover:bg-white"
                      : "border-[#1f3328]/40 hover:bg-[#1f3328] hover:text-[#eef0e8]"
                  }`}
                >
                  Request this stay
                </a>
              </article>
            </Rise>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-[#1f3328]/60">Included in every stay</p>
            <p className="display mt-4 text-3xl leading-tight sm:text-4xl">
              Nothing to add up <em>at checkout.</em>
            </p>
          </div>
          <dl className="divide-y divide-[#1f3328]/15 border-y border-[#1f3328]/15 lg:col-span-8">
            {INCLUDED.map(([t, d]) => (
              <div key={t} className="grid grid-cols-1 gap-1 py-5 sm:grid-cols-[200px_1fr] sm:gap-6">
                <dt className="text-[14px] font-medium">{t}</dt>
                <dd className="text-[14px] leading-relaxed text-[#1f3328]/70">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="eyebrow mt-8 text-[#1f3328]/50">
          Sample prices for a fictional retreat. Not included: travel, wine and Washington lodging tax.
        </p>
      </div>
    </section>
  );
}
