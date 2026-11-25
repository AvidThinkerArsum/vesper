"use client";

import { useEffect, useState } from "react";

// Visible from the first paint. Over the lake it is just type on a soft shade;
// once the page moves on, a frosted cream bar keeps it legible over wood, fog and dusk.
export function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > window.innerHeight * 0.35);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${
        solid || open
          ? "border-[#0f1f17]/10 bg-[#eef0e8]/85 text-[#0f1f17] backdrop-blur-md"
          : "border-transparent bg-transparent text-[#f2f3ee]"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-4 px-5 sm:h-20 sm:px-10">
        <a href="#top" className="flex min-h-11 flex-col justify-center">
          <span className="display block text-3xl font-medium leading-none tracking-[0.04em] sm:text-4xl">vesper</span>
          <span className="eyebrow mt-1 hidden text-[0.5rem] font-semibold opacity-80 sm:block">A retreat in the Cascades</span>
        </a>
        <div className="flex items-center gap-3 text-[12px] font-medium sm:gap-7">
          <button
            type="button"
            aria-expanded={open}
            aria-controls="phone-menu"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex min-h-11 min-w-11 items-center justify-center px-2 md:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
          <a href="#stays" className="hidden hover:opacity-70 md:inline">Stays &amp; prices</a>
          <a href="#how" className="hidden hover:opacity-70 lg:inline">How it works</a>
          <a
            href="#request"
            className={`inline-flex min-h-11 items-center whitespace-nowrap rounded-full border px-5 text-[12px] font-medium transition ${
              solid || open
                ? "border-[#0f1f17] bg-[#0f1f17] text-[#eef0e8] hover:bg-[#1f3328]"
                : "border-[#f2f3ee]/70 hover:bg-[#f2f3ee] hover:text-[#0f1f17]"
            }`}
          >
            Request a stay
          </a>
        </div>
      </nav>
      {open ? (
        <div id="phone-menu" className="border-t border-[#0f1f17]/10 px-5 pb-6 md:hidden">
          <ul className="divide-y divide-[#0f1f17]/10">
            {[
              ["#stays", "Stays & prices"],
              ["#how", "How a stay works"],
              ["#pace", "A day, yours"],
              ["#notes", "Guest notes & questions"],
              ["#request", "Request a stay"],
            ].map(([href, label]) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)} className="display flex min-h-14 items-center text-2xl">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
