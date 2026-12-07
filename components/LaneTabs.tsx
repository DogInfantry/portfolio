"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Lane = { key: string; title: string; count: number };

const FORMS = [
  { key: "all", label: "All" },
  { key: "app", label: "Interactive" },
  { key: "doc", label: "Reports and papers" },
] as const;
type Form = (typeof FORMS)[number]["key"];

/**
 * The home page's lanes as three tabs, one lane on screen at a time.
 *
 * Every panel is server-rendered and stays in the HTML (hidden, not removed),
 * so crawlers and the no-JS reader still get all of the work. Any link to a
 * lane (#strategy) or to a piece (#britannia-...) opens the right tab first,
 * which keeps the hero contents and the About skill links working. Imports
 * nothing from data/: the server passes titles, counts and the slug-to-lane map.
 */
export default function LaneTabs({
  lanes,
  laneOf,
  panels,
}: {
  lanes: Lane[];
  /** item slug to lane key, so a link to a piece can open its lane */
  laneOf: Record<string, string>;
  panels: ReactNode[];
}) {
  const [active, setActive] = useState(lanes[0].key);
  const [form, setForm] = useState<Form>("all");
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    function follow() {
      const id = decodeURIComponent(location.hash.slice(1));
      const lane = lanes.some((l) => l.key === id) ? id : laneOf[id];
      if (!lane) return;
      setActive(lane);
      setForm("all");
      // wait for the panel to be shown before scrolling to it
      requestAnimationFrame(() => {
        const target =
          id === lane ? root.current : document.getElementById(id);
        target?.scrollIntoView({ block: "start" });
      });
    }
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, [lanes, laneOf]);

  function onKey(e: React.KeyboardEvent, i: number) {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    const next = (i + step + lanes.length) % lanes.length;
    setActive(lanes[next].key);
    tabs.current[next]?.focus();
  }

  return (
    <div ref={root} className="scroll-mt-24" data-form={form}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="font-serif text-chapter">Proof of work</h2>
        <div
          role="group"
          aria-label="Filter by form"
          className="sc flex flex-wrap gap-2"
        >
          {FORMS.map((f) => (
            <button
              key={f.key}
              type="button"
              aria-pressed={form === f.key}
              onClick={() => setForm(f.key)}
              className={`rounded-sm border px-3 py-1.5 transition-colors ${
                form === f.key
                  ? "border-foreground bg-foreground text-background"
                  : "border-line-strong text-muted hover:border-accent hover:text-accent"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Lanes"
        className="mt-6 grid grid-cols-3 gap-2 border-b border-line pb-3 md:gap-3"
      >
        {lanes.map((l, i) => {
          const on = l.key === active;
          return (
            <button
              key={l.key}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${l.key}`}
              aria-selected={on}
              aria-controls={`lane-${l.key}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(l.key)}
              onKeyDown={(e) => onKey(e, i)}
              className={`flex flex-col gap-3 rounded-sm border border-b-[3px] p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:translate-y-px md:p-5 ${
                on
                  ? "border-foreground border-b-accent bg-foreground text-background"
                  : "cursor-pointer border-line-strong bg-card shadow-sm hover:border-accent"
              }`}
            >
              <span className="sc tnum flex items-center justify-between gap-2">
                <span className={on ? "opacity-70" : "text-accent"}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`rounded-sm px-2 py-0.5 ${
                    on ? "bg-accent text-on-accent" : "bg-sunken text-muted"
                  }`}
                >
                  {l.count}<span className="hidden md:inline"> pieces</span>
                </span>
              </span>
              <span className="flex items-end justify-between gap-2 text-sm font-semibold leading-snug tracking-tight md:text-lg">
                {l.title}
                <span
                  aria-hidden="true"
                  className={`shrink-0 ${on ? "text-accent" : "text-muted"}`}
                >
                  {on ? "↓" : "→"}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {lanes.map((l, i) => (
        <div
          key={l.key}
          id={`lane-${l.key}`}
          role="tabpanel"
          aria-labelledby={`tab-${l.key}`}
          hidden={l.key !== active}
          className="mt-8"
        >
          {panels[i]}
        </div>
      ))}
    </div>
  );
}
