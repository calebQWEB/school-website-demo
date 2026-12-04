import Button from "@/components/Button";
import Container from "@/components/Container";
import { Kicker } from "@/components/SectionHead";
import { curriculumStages } from "@/lib/curriculum";

export const metadata = {
  title: "Curriculum Overview",
  description:
    "Explore the year-by-year learning plan across Early Years, Primary and Secondary School.",
};

const curriculumPrinciples = [
  {
    number: "01",
    title: "Strong foundations",
    text: "Build essential skills and confidence at every stage.",
  },
  {
    number: "02",
    title: "Learning by doing",
    text: "Explore ideas through questions, practice and projects.",
  },
  {
    number: "03",
    title: "Ready for what’s next",
    text: "Grow the independence and perspective to take the next step.",
  },
];

function Chevron({ group }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`h-4 w-4 transition-transform ${
        group === "stage"
          ? "group-open/stage:rotate-180"
          : "group-open/term:rotate-180"
      }`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
    >
      <path d="m3 6 5 5 5-5" />
    </svg>
  );
}

export default function CurriculumOverviewPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-primary text-white">
        <div
          className="pointer-events-none absolute -top-32 right-[6%] h-80 w-80 rounded-full border border-accent-light/20 md:h-[460px] md:w-[460px]"
          aria-hidden="true"
        />
        <Container className="relative grid gap-10 py-16 md:grid-cols-[1.15fr_0.85fr] md:items-center lg:gap-16 lg:py-24">
          <div>
            <Kicker className="text-accent-light before:bg-accent-light">
              Curriculum overview
            </Kicker>
            <h1 className="mt-5 mb-6 max-w-[760px] text-[clamp(42px,6.2vw,74px)]">
              A full year,
              <em className="block italic text-accent-light">
                week by week.
              </em>
            </h1>
            <p className="mb-8 max-w-[590px] text-lg text-white/70">
              Explore a clear learning journey across Early Years, Primary and
              Secondary. Each stage has its own weekly plan, built to support
              progress throughout the year.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href="#year-plan" variant="pill">
                Explore the year plan
              </Button>
              <Button href="/courses" variant="ghost">
                View courses
              </Button>
            </div>
          </div>

          <div className="rounded-[24px] border border-white/10 bg-white/5 p-6 sm:p-8">
            <div className="mb-5 text-xs font-bold tracking-[0.15em] text-accent-light uppercase">
              The academic year
            </div>
            <div className="divide-y divide-white/15">
              {[
                ["03", "Terms"],
                ["13", "Teaching weeks per term"],
                ["39", "Weeks in the year plan"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="flex items-center gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <span className="font-serif text-3xl text-accent-light">
                    {value}
                  </span>
                  <span className="text-sm font-medium text-white/80">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section id="year-plan" className="scroll-mt-24 bg-page py-16 lg:py-20">
        <Container>
          <div className="grid gap-8 border-b border-line pb-9 md:grid-cols-[1fr_0.8fr] md:items-end">
            <div>
              <Kicker>Choose a stage</Kicker>
              <h2 className="mt-4 max-w-[620px] text-[clamp(34px,4.4vw,54px)]">
                A plan for every learner.
              </h2>
            </div>
            <p className="max-w-[510px] text-muted md:justify-self-end">
              This high-level outline covers three 13-week terms. Weekly
              subject content and pacing can be adapted to each year group and
              the school’s approved syllabus.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {["3 terms", "13 teaching weeks per term", "39 weeks mapped"].map(
              (label) => (
                <span
                  key={label}
                  className="rounded-full bg-white px-4 py-2 text-xs font-bold text-primary"
                >
                  {label}
                </span>
              ),
            )}
          </div>

          <div className="mt-8 space-y-4">
            {curriculumStages.map((stage, stageIndex) => (
              <details
                key={stage.title}
                className="group/stage rounded-2xl border border-line bg-white shadow-sm transition hover:border-primary/35 hover:shadow-md"
                open={stageIndex === 0}
              >
                <summary className="flex cursor-pointer list-none items-center gap-4 rounded-2xl px-5 py-5 transition-colors hover:bg-soft/50 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary sm:px-7">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-soft font-serif text-xl text-primary">
                    0{stageIndex + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">
                      {stage.title}
                      <span className="ml-2 text-sm font-normal text-muted">
                        {stage.age}
                      </span>
                    </span>
                    <span className="block text-sm text-muted">
                      {stage.overview}
                    </span>
                  </span>
                  <span className="hidden text-xs font-bold text-primary sm:block">
                    View 3 term plans
                  </span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-primary/20 text-primary transition-colors group-hover/stage:border-primary/45 group-hover/stage:bg-soft">
                    <Chevron group="stage" />
                  </span>
                </summary>
                <div className="border-t border-line px-4 py-5 sm:px-7">
                  <div className="grid items-start gap-4 lg:grid-cols-3">
                    {stage.terms.map((term, termIndex) => (
                      <details
                        key={term.name}
                        className="group/term rounded-xl border border-line bg-page transition hover:border-primary/35"
                        open={stageIndex === 0 && termIndex === 0}
                      >
                        <summary className="flex cursor-pointer list-none items-center gap-3 rounded-xl px-4 py-4 transition-colors hover:bg-soft/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary">
                          <span className="min-w-0 flex-1">
                            <span className="block text-[11px] font-bold tracking-[0.12em] text-primary uppercase">
                              {term.name}
                            </span>
                            <span className="mt-1 block text-sm font-semibold">
                              {term.theme}
                            </span>
                          </span>
                          <span className="shrink-0 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-muted">
                            13 weeks
                          </span>
                          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-primary/20 text-primary transition-colors group-hover/term:border-primary/45 group-hover/term:bg-soft">
                            <Chevron group="term" />
                          </span>
                        </summary>
                        <ol className="divide-y divide-line border-t border-line px-4">
                          {term.weeks.map((topic, weekIndex) => (
                            <li
                              key={topic}
                              className="grid grid-cols-[58px_1fr] gap-2 py-3 text-sm"
                            >
                              <span className="text-xs font-bold text-primary">
                                Week {weekIndex + 1}
                              </span>
                              <span className="text-muted">{topic}</span>
                            </li>
                          ))}
                        </ol>
                      </details>
                    ))}
                  </div>
                </div>
              </details>
            ))}
          </div>

          <div className="mt-12 grid gap-7 border-t border-line pt-8 sm:grid-cols-3">
            {curriculumPrinciples.map((principle) => (
              <article
                key={principle.number}
                className="border-t border-primary pt-4"
              >
                <span className="font-serif text-2xl text-primary">
                  {principle.number}
                </span>
                <h3 className="mt-3 mb-2 text-[22px]">{principle.title}</h3>
                <p className="text-sm text-muted">{principle.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
