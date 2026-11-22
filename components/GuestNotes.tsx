"use client";

import { Rise, Words } from "@/components/ui/Reveal";

const NOTES = [
  {
    quote: "I came for the photographs and stayed for the breakfasts. Our guide knew exactly where the fog would sit at six in the morning.",
    who: "Maya R., Portland",
    stay: "A lake room, four nights",
  },
  {
    quote: "The first trip in years where I didn't check the time. I came home with twelve frames I actually like.",
    who: "Daniel O., Vancouver BC",
    stay: "The slow week",
  },
  {
    quote: "We're not serious photographers, and nobody made us feel we should be. We mostly read by the window. Perfect.",
    who: "Priya and Sam, Seattle",
    stay: "The loft, three nights",
  },
];

const FAQ = [
  {
    q: "Do I need to be a serious photographer?",
    a: "No. Guests come with phones, film cameras and full kits. The walks are paced for whoever is there, and you can skip any of them.",
  },
  {
    q: "What if it rains all week?",
    a: "It will rain some of the time; it's why the light here looks the way it does. We lend rain covers, and the editing studio and the sauna are at their best on wet afternoons.",
  },
  {
    q: "Can I come on my own?",
    a: "Yes, and many people do. A lake room for one is from $290 a night, and dinner at the long table is easy company.",
  },
  {
    q: "What if my plans change?",
    a: "The deposit is refundable up to 30 days before you arrive. After that we'll move your dates once, free, to any open week that season.",
  },
  {
    q: "How do I get there?",
    a: "About three hours' drive from Seattle; the last mile is gravel but fine for any car. Without one, we collect you from the train in Leavenworth.",
  },
  {
    q: "Can I bring children or a dog?",
    a: "Vesper is for guests 16 and over, and we can't host pets: the lake is a nesting ground in spring.",
  },
];

// Sample guest notes and plain answers, before the request form.
export function GuestNotes() {
  return (
    <section id="notes" className="scroll-mt-20 bg-[#eef0e8] text-[#1f3328]">
      <div className="mx-auto max-w-[1600px] px-6 py-28 sm:px-10 lg:py-40">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow text-[#1f3328]/60">Guest notes</p>
            <h2 className="display mt-6 text-5xl leading-[0.98] sm:text-6xl lg:text-[4.6rem]">
              <Words text="Left on" />
              <br />
              <Words italic="the windowsill." delay={0.15} />
            </h2>
          </div>
          <p className="eyebrow max-w-xs text-[#1f3328]/50 lg:text-right">Sample notes, written for this demo</p>
        </div>

        <ul className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {NOTES.map((n, i) => (
            <li key={n.who}>
              <Rise delay={i * 0.1} className="h-full">
                <figure className="flex h-full flex-col border-t border-[#1f3328]/25 pt-8">
                  <blockquote className="display text-[1.65rem] leading-snug">&ldquo;{n.quote}&rdquo;</blockquote>
                  <figcaption className="mt-auto pt-8 text-[13px]">
                    <span className="font-medium">{n.who}</span>
                    <span className="block text-[#1f3328]/60">{n.stay}</span>
                  </figcaption>
                </figure>
              </Rise>
            </li>
          ))}
        </ul>

        <div className="mt-28 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-[#1f3328]/60">Before you ask</p>
            <h2 className="display mt-4 text-4xl leading-tight sm:text-5xl">
              A few honest <em>answers.</em>
            </h2>
          </div>
          <div className="divide-y divide-[#1f3328]/15 border-y border-[#1f3328]/15 lg:col-span-8">
            {FAQ.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-[15px] font-medium [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="text-lg font-normal text-[#1f3328]/50 transition group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-2xl pb-6 text-[14px] leading-relaxed text-[#1f3328]/75">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
