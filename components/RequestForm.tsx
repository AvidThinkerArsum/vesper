"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const STAYS = ["A lake room", "The loft with the long view", "The slow week", "Not sure yet"] as const;
const MIN_NIGHTS: Record<string, number> = { "The slow week": 6 };

type Fields = { stay: string; arrive: string; depart: string; guests: string; name: string; email: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { stay: "A lake room", arrive: "", depart: "", guests: "2", name: "", email: "", message: "" };

const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const nightsBetween = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000);
const pretty = (s: string) =>
  new Date(`${s}T12:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric" });

function validate(f: Fields, today: string): Errors {
  const e: Errors = {};
  const min = MIN_NIGHTS[f.stay] ?? 3;
  if (!f.arrive) e.arrive = "Choose the day you'd like to arrive.";
  else if (f.arrive < today) e.arrive = "That date has already passed.";
  if (!f.depart) e.depart = "Choose the day you'd like to leave.";
  else if (f.arrive && nightsBetween(f.arrive, f.depart) < min)
    e.depart = `${f.stay === "The slow week" ? "The slow week is" : "Stays are"} at least ${min} nights.`;
  if (!f.name.trim()) e.name = "Tell us what to call you.";
  if (!f.email.trim()) e.email = "We need an email to reply to.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "That email doesn't look quite right.";
  if (f.message.length > 1000) e.message = "Keep it under 1,000 characters.";
  return e;
}

// A real-feeling request form that sends nothing anywhere: Vesper is fictional.
const noopSubscribe = () => () => {};

export function RequestForm() {
  const [f, setF] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<Fields | null>(null);
  // Today's date is only known in the browser, so the static HTML renders it empty.
  const today = useSyncExternalStore(noopSubscribe, () => iso(new Date()), () => "");
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // "Request this stay" buttons elsewhere on the page preselect their stay.
    const onClick = (ev: MouseEvent) => {
      const el = (ev.target as HTMLElement | null)?.closest<HTMLElement>("[data-stay]");
      const stay = el?.dataset.stay;
      if (stay) setF((p) => ({ ...p, stay }));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (sent) doneRef.current?.focus();
  }, [sent]);

  const set = (k: keyof Fields) => (ev: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const v = ev.target.value;
    setF((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate(f, today || iso(new Date()));
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setSent(f);
  }

  if (sent) {
    const first = sent.name.trim().split(/\s+/)[0];
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="bg-[#eef0e8] p-7 text-[#1f3328] outline-none sm:p-10">
        <p className="eyebrow text-[#1f3328]/55">Request received</p>
        <p className="display mt-4 text-4xl leading-tight sm:text-5xl">
          Thank you, <em>{first}.</em>
        </p>
        <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#1f3328]/80">
          We&apos;ll reply to <span className="font-medium">{sent.email.trim()}</span> within one business day with what&apos;s
          open for {sent.stay === "Not sure yet" ? "a stay" : sent.stay.replace(/^A |^The /, "the ").toLowerCase()},{" "}
          {pretty(sent.arrive)} to {pretty(sent.depart)} ({nightsBetween(sent.arrive, sent.depart)} nights). Nothing is booked
          until you say so.
        </p>
        <p className="mt-6 text-[12px] text-[#1f3328]/55">This is a demo page for a fictional retreat, so nothing was actually sent.</p>
        <button
          type="button"
          onClick={() => {
            setSent(null);
            setF(EMPTY);
          }}
          className="mt-8 inline-flex min-h-11 items-center border-b border-[#1f3328]/40 text-[13px] font-medium"
        >
          Start a new request
        </button>
      </div>
    );
  }

  const field = "mt-2 block min-h-12 w-full rounded-none border border-[#1f3328]/25 bg-white/70 px-4 text-[15px] text-[#1f3328] placeholder:text-[#1f3328]/40 focus:border-[#1f3328] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f3328]/40 aria-[invalid=true]:border-[#9a3b2a]";
  const label = "text-[12px] font-medium text-[#1f3328]";
  const err = (k: keyof Fields) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-2 text-[12px] text-[#9a3b2a]">
        {errors[k]}
      </p>
    ) : null;
  const a11y = (k: keyof Fields) => ({
    id: k,
    name: k,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
  });

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} aria-label="Request a stay" className="bg-[#eef0e8] p-6 text-[#1f3328] sm:p-10">
      <p className="eyebrow text-[#1f3328]/55">Request a stay</p>
      <p className="mt-3 text-[14px] leading-relaxed text-[#1f3328]/75">
        Tell us when you&apos;d like to come. We&apos;ll reply within one business day. No payment is taken here.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="stay" className={label}>Which stay</label>
          <select {...a11y("stay")} value={f.stay} onChange={set("stay")} className={field}>
            {STAYS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="arrive" className={label}>Arriving</label>
          <input type="date" {...a11y("arrive")} min={today || undefined} value={f.arrive} onChange={set("arrive")} className={field} />
          {err("arrive")}
        </div>
        <div>
          <label htmlFor="depart" className={label}>Leaving</label>
          <input type="date" {...a11y("depart")} min={f.arrive || today || undefined} value={f.depart} onChange={set("depart")} className={field} />
          {err("depart")}
        </div>
        <div>
          <label htmlFor="guests" className={label}>Guests</label>
          <select {...a11y("guests")} value={f.guests} onChange={set("guests")} className={field}>
            <option value="1">1 guest</option>
            <option value="2">2 guests</option>
          </select>
        </div>
        <div>
          <label htmlFor="name" className={label}>Your name</label>
          <input type="text" autoComplete="name" {...a11y("name")} value={f.name} onChange={set("name")} className={field} />
          {err("name")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="email" className={label}>Email</label>
          <input type="email" autoComplete="email" inputMode="email" {...a11y("email")} value={f.email} onChange={set("email")} className={field} />
          {err("email")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={label}>
            Anything we should know <span className="font-normal text-[#1f3328]/55">(optional)</span>
          </label>
          <textarea
            rows={3}
            {...a11y("message")}
            value={f.message}
            onChange={set("message")}
            placeholder="What you like to photograph, dietary needs, a slow morning person…"
            className={`${field} py-3`}
          />
          {err("message")}
        </div>
      </div>

      <button
        type="submit"
        className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1f3328] px-8 text-sm font-medium text-[#eef0e8] transition hover:bg-[#0f1f17] sm:w-auto"
      >
        Send my request <span className="text-[0.7rem]">→</span>
      </button>
      <p className="mt-4 text-[12px] text-[#1f3328]/55">Rooms hold for two. Stays are three nights or more; the slow week is six.</p>
    </form>
  );
}
