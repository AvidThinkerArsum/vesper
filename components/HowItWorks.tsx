"use client";

import { Rise, Words } from "@/components/ui/Reveal";

const STEPS = [
  {
    title: "Ask for your dates",
    body: "Send a short request with the dates you have in mind. We reply within one business day with what is open, and nothing is booked until you say so.",
  },
  {
    title: "Hold the room",
    body: "A 20% deposit holds it. Dates can move for free up to 30 days before you arrive, and we send a short note on what to pack.",
  },
  {
    title: "Arrive in the afternoon",
    body: "About three hours from Seattle by car. Without one, we collect you from the train in Leavenworth. Tea, then your first walk at last light.",
  },
  {
    title: "Walk, rest, repeat",
    body: "A guide meets you at first light each morning. Everything after breakfast is optional, including the camera.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-20 bg-[#e7ebdf] text-[#1f3328]">
      <div className="mx-auto max-w-[1600px] px-6 pb-28 sm:px-10 lg:pb-40">
        <div className="hairline text-[#1f3328]" />
        <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-[#1f3328]/60">How a stay works</p>
            <h2 className="display mt-6 text-5xl leading-[0.98] sm:text-6xl">
              <Words text="Four quiet" />
              <br />
              <Words italic="steps." delay={0.15} />
            </h2>
          </div>
          <ol className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-8">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <Rise delay={i * 0.08}>
                  <p className="display text-2xl italic text-[#1f3328]/50">0{i + 1}</p>
                  <h3 className="mt-3 text-[16px] font-medium">{s.title}</h3>
                  <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-[#1f3328]/75">{s.body}</p>
                </Rise>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
