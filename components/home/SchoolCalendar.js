"use client";

import { useState } from "react";
import Link from "next/link";
import { calendar } from "@/lib/content";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const pad = (n) => String(n).padStart(2, "0");
const iso = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;
const parse = (s) => {
  const [y, m, d] = s.split("-").map(Number);
  return { y, m: m - 1, d };
};

const events = [...calendar.events].sort((a, b) =>
  a.start.localeCompare(b.start),
);
const first = parse(events[0].start);
const last = parse(events[events.length - 1].end);
const MIN = first.y * 12 + first.m;
const MAX = last.y * 12 + last.m;

function rangeLabel(e) {
  const s = parse(e.start);
  const f = parse(e.end);
  if (e.start === e.end) return null;
  return `${SHORT[s.m]} ${s.d} – ${SHORT[f.m]} ${f.d}`;
}

export default function SchoolCalendar() {
  const [index, setIndex] = useState(MIN);
  const [selected, setSelected] = useState(null);

  const year = Math.floor(index / 12);
  const month = index % 12;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const offset = (new Date(year, month, 1).getDay() + 6) % 7; // Monday first

  const eventsOn = (d) => events.filter((e) => e.start <= d && d <= e.end);
  const monthStart = iso(year, month, 1);
  const monthEnd = iso(year, month, daysInMonth);
  const monthEvents = events.filter(
    (e) => e.start <= monthEnd && e.end >= monthStart,
  );
  const list = selected ? eventsOn(selected) : monthEvents;

  const go = (step) => {
    setIndex((i) => Math.min(MAX, Math.max(MIN, i + step)));
    setSelected(null);
  };

  const cells = [
    ...Array(offset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className="w-full rounded-3xl border border-white/15 bg-white/[0.06] p-4 text-white backdrop-blur-md lg:p-5">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h2 className="text-xl">{calendar.title}</h2>
          <p className="text-sm text-accent-light">
            {MONTHS[month]} {year}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => go(-1)}
            disabled={index <= MIN}
            aria-label="Previous month"
            className="grid h-9 w-9 place-items-center rounded-full border border-white/25 transition hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button
            onClick={() => go(1)}
            disabled={index >= MAX}
            aria-label="Next month"
            className="grid h-9 w-9 place-items-center rounded-full border border-white/25 transition hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold tracking-wide text-white/50 uppercase">
        {WEEKDAYS.map((w) => (
          <span key={w} className="py-1">
            {w}
          </span>
        ))}
      </div>

      <div className="mt-1 grid grid-cols-7 gap-1">
        {cells.map((day, i) => {
          if (!day) return <span key={`e${i}`} />;
          const date = iso(year, month, day);
          const has = eventsOn(date).length > 0;
          if (!has) {
            return (
              <span
                key={date}
                className="grid h-8 place-items-center text-[13px] text-white/60"
              >
                {day}
              </span>
            );
          }
          const active = selected === date;
          return (
            <button
              key={date}
              onClick={() => setSelected(active ? null : date)}
              aria-pressed={active}
              className={`grid h-8 place-items-center rounded-lg text-[13px] font-bold transition ${
                active
                  ? "bg-accent text-primary"
                  : "bg-accent/20 text-accent-light ring-1 ring-accent/40 hover:bg-accent/35"
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-white/60">
        <span>{selected ? "Selected day" : `Events in ${MONTHS[month]}`}</span>
        {selected && (
          <button
            onClick={() => setSelected(null)}
            className="font-semibold text-accent-light hover:underline"
          >
            Show all
          </button>
        )}
      </div>

      <ul className="mt-2 max-h-[128px] space-y-1 overflow-y-auto pr-1">
        {list.length === 0 && (
          <li className="py-3 text-sm text-white/60">No events this month.</li>
        )}
        {list.map((e) => {
          const s = parse(e.start);
          const range = rangeLabel(e);
          return (
            <li key={e.title + e.start}>
              <div className="flex items-start gap-3 rounded-xl p-2.5">
                <div className="w-[48px] flex-none text-center leading-[1.1]">
                  <span className="block text-[11px] font-bold tracking-[0.06em] text-accent-light">
                    {SHORT[s.m].toUpperCase()}
                  </span>
                  <b className="font-serif text-2xl font-normal">{s.d}</b>
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold">{e.title}</span>
                    {e.featured && (
                      <span className="rounded-full bg-accent/25 px-2 py-0.5 text-[10px] font-bold tracking-wide text-accent-light uppercase">
                        Featured
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-white/60">
                    {range ? `${range} · ` : ""}
                    {e.dateLabel || e.time}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <Link
        href={calendar.viewAllHref}
        className="mt-3 inline-block border-b-[1.5px] border-accent pb-0.5 text-sm font-bold text-white transition hover:text-accent-light"
      >
        {calendar.viewAllLabel}
      </Link>
    </div>
  );
}
