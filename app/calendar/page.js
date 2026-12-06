import Button from "@/components/Button";
import Container from "@/components/Container";
import { Kicker } from "@/components/SectionHead";
import { calendar } from "@/lib/content";

export const metadata = {
  title: "School Calendar",
  description:
    "View school term dates and sample events for Mate Nursery and Primary School and Mate Comprehensive High School.",
};

const terms = [
  {
    number: "01",
    name: "First Term",
    start: "2026-09-14",
    end: "2026-12-18",
    text: "Welcome back, settle into routines and build a strong start to the school year.",
  },
  {
    number: "02",
    name: "Second Term",
    start: "2027-01-11",
    end: "2027-04-16",
    text: "Continue learning with community events, open days and a mid-term break.",
  },
  {
    number: "03",
    name: "Third Term",
    start: "2027-05-03",
    end: "2027-07-30",
    text: "Celebrate progress, finish the year and look ahead to what comes next.",
  },
];

const monthFormatter = new Intl.DateTimeFormat("en", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const shortMonthFormatter = new Intl.DateTimeFormat("en", {
  month: "short",
  timeZone: "UTC",
});
const dateFormatter = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});
const dayFormatter = new Intl.DateTimeFormat("en", {
  day: "numeric",
  timeZone: "UTC",
});

function toUtcDate(value) {
  return new Date(`${value}T00:00:00Z`);
}

function formatDateRange(start, end) {
  const startDate = toUtcDate(start);
  const endDate = toUtcDate(end);

  if (start === end) return dateFormatter.format(startDate);

  if (
    startDate.getUTCMonth() === endDate.getUTCMonth() &&
    startDate.getUTCFullYear() === endDate.getUTCFullYear()
  ) {
    return `${shortMonthFormatter.format(startDate)} ${dayFormatter.format(startDate)}–${dayFormatter.format(endDate)}, ${startDate.getUTCFullYear()}`;
  }

  return `${dateFormatter.format(startDate)} – ${dateFormatter.format(endDate)}`;
}

const eventsByMonth = Object.values(
  calendar.events.reduce((groups, event) => {
    const date = toUtcDate(event.start);
    const key = `${date.getUTCFullYear()}-${date.getUTCMonth()}`;

    if (!groups[key]) {
      groups[key] = {
        label: monthFormatter.format(date),
        events: [],
      };
    }

    groups[key].events.push(event);
    return groups;
  }, {}),
);

function eventCategoryClass(category) {
  if (category === "Term date") {
    return "bg-accent/15 text-primary";
  }
  if (category === "Public holiday") {
    return "bg-primary/10 text-primary";
  }
  if (category === "School break") {
    return "bg-soft text-primary";
  }
  return "bg-accent-light/35 text-primary";
}

export default function CalendarPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-page">
        <div
          className="pointer-events-none absolute -top-20 right-[4%] h-72 w-72 rounded-full border border-accent/15 md:h-[420px] md:w-[420px]"
          aria-hidden="true"
        />
        <Container className="relative grid gap-12 py-16 md:grid-cols-[1.05fr_0.95fr] md:items-center lg:gap-16 lg:py-24">
          <div>
            <Kicker>School calendar · 2026–27</Kicker>
            <h1 className="mt-5 mb-6 max-w-[680px] text-[clamp(42px,6.4vw,76px)]">
              Plan the school year.
            </h1>
            <p className="mb-8 max-w-[570px] text-lg text-muted">
              Keep track of term dates, school events and holidays throughout
              the year.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href="#term-dates">View term dates</Button>
              <Button href="/contact" variant="outline">
                Ask a question
              </Button>
            </div>
          </div>

          <aside className="relative rounded-[28px] bg-primary p-6 text-white shadow-[0_30px_70px_-35px_rgba(12,26,54,0.65)] sm:p-8">
            <div className="mb-5 text-xs font-bold tracking-[0.16em] text-accent-light uppercase">
              2026–27 at a glance
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <span className="block font-serif text-4xl text-accent-light">
                  03
                </span>
                <span className="mt-1 block text-sm text-white/65">
                  School terms
                </span>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <span className="block font-serif text-4xl text-accent-light">
                  {calendar.events.length}
                </span>
                <span className="mt-1 block text-sm text-white/65">
                  Key dates & events
                </span>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-white/60">
              This is an illustrative calendar preview. Dates may change;
              please confirm important arrangements with the school.
            </p>
          </aside>
        </Container>
      </section>

      <section id="term-dates" className="scroll-mt-24 bg-soft py-16 lg:py-20">
        <Container>
          <div className="mb-9 grid gap-6 md:grid-cols-[1fr_0.8fr] md:items-end">
            <div>
              <Kicker>Term dates</Kicker>
              <h2 className="mt-4 text-[clamp(34px,4.4vw,54px)]">
                A year at a glance.
              </h2>
            </div>
            <p className="max-w-[500px] text-muted md:justify-self-end">
              Each term brings a fresh start, new milestones and time to
              reflect on how far students have come.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {terms.map((term) => (
              <article
                key={term.number}
                className="rounded-[22px] border border-line bg-white p-6 transition hover:-translate-y-1 hover:border-accent hover:shadow-lg"
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="font-serif text-3xl text-accent">
                    {term.number}
                  </span>
                  <span className="rounded-full bg-soft px-3 py-1 text-xs font-bold text-muted">
                    2026–27
                  </span>
                </div>
                <h3 className="mb-2 text-[26px]">{term.name}</h3>
                <p className="mb-5 text-sm text-muted">{term.text}</p>
                <div className="border-t border-line pt-4">
                  <p className="text-xs font-bold tracking-[0.1em] text-accent uppercase">
                    Term dates
                  </p>
                  <p className="mt-1 text-sm font-semibold">
                    {formatDateRange(term.start, term.end)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="key-dates" className="scroll-mt-24 bg-page py-16 lg:py-20">
        <Container>
          <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
            <div>
              <Kicker>Key dates & events</Kicker>
              <h2 className="mt-4 text-[clamp(34px,4.4vw,54px)]">
                Mark the moments that matter.
              </h2>
            </div>
            <p className="max-w-[440px] text-sm text-muted">
              Open days, celebrations, breaks and public holidays—all in one
              place.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {eventsByMonth.map((month) => (
              <section
                key={month.label}
                className="rounded-[22px] border border-line bg-white p-5 sm:p-6"
              >
                <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
                  <h3 className="text-xl">{month.label}</h3>
                  <span className="text-xs font-semibold text-muted">
                    {month.events.length}{" "}
                    {month.events.length === 1 ? "date" : "dates"}
                  </span>
                </div>
                <ul className="divide-y divide-line">
                  {month.events.map((event) => {
                    const startDate = toUtcDate(event.start);

                    return (
                      <li
                        key={`${event.title}-${event.start}`}
                        className="flex gap-4 py-4 first:pt-1 last:pb-1"
                      >
                        <time
                          dateTime={event.start}
                          className="grid h-[58px] w-[54px] shrink-0 content-center rounded-xl bg-soft text-center"
                        >
                          <span className="text-[10px] font-bold tracking-wide text-accent uppercase">
                            {shortMonthFormatter.format(startDate)}
                          </span>
                          <span className="font-serif text-2xl leading-tight text-primary">
                            {startDate.getUTCDate()}
                          </span>
                        </time>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="text-sm font-bold">{event.title}</h4>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${eventCategoryClass(event.category)}`}
                            >
                              {event.category}
                            </span>
                          </div>
                          <p className="mt-1 text-sm text-muted">
                            {event.description}
                          </p>
                          <p className="mt-1 text-xs font-semibold text-muted/80">
                            {formatDateRange(event.start, event.end)}
                            {event.time ? ` · ${event.time}` : ""}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
