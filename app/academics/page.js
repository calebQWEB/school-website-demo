import Button from "@/components/Button";
import Container from "@/components/Container";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import { Kicker } from "@/components/SectionHead";
import { about, programs } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata = {
  title: "Academics",
  description: programs.text,
};

const learningPillars = [
  {
    title: "Academic Excellence",
    text: "An inquiry-led global curriculum.",
  },
  {
    title: "Holistic Growth",
    text: "Learning that values mind, body, and character.",
  },
  {
    title: "Global Perspective",
    text: "A connected international community.",
  },
  {
    title: "Future Ready",
    text: "Creativity, leadership, and technology.",
  },
];

export default function AcademicsPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-page">
        <div
          className="pointer-events-none absolute top-12 right-[8%] h-52 w-52 rounded-full border border-primary/15 md:h-72 md:w-72"
          aria-hidden="true"
        />
        <Container className="relative py-16 md:py-20 lg:py-24">
          <div className="mx-auto max-w-[940px] text-center">
            <div className="mb-6 flex items-center justify-center gap-3 text-sm font-semibold text-primary before:h-px before:w-8 before:bg-primary before:content-[''] after:h-px after:w-8 after:bg-primary after:content-['']">
              Academics
            </div>
            <h1 className="mx-auto mb-6 max-w-[1050px] text-[clamp(42px,7vw,82px)]">
              An education for every
              <em className="block italic text-primary">next step.</em>
            </h1>
            <p className="mx-auto mb-8 max-w-[660px] text-lg text-muted">
              {programs.text}
            </p>
            <p className="mx-auto mb-8 max-w-[660px] text-sm text-muted">
              {about.admissionStatement}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button href="#pathways">Explore the pathways</Button>
              <Button href="/schedule-visit" variant="outline">
                Plan a visit
              </Button>
            </div>
            <div className="mx-auto mt-12 flex max-w-[720px] items-center justify-between gap-3 border-t border-line pt-5 text-[11px] font-bold tracking-[0.12em] text-muted uppercase">
              <span>Ages 2–5</span>
              <span className="h-px flex-1 bg-primary/40" />
              <span>Ages 5–11</span>
              <span className="h-px flex-1 bg-primary/40" />
              <span>Ages 11–18</span>
            </div>
          </div>
        </Container>
      </section>

      <section id="pathways" className="bg-primary py-[72px] text-white lg:py-[96px]">
        <Container>
          <div className="grid gap-4 border-b border-white/15 pb-8 md:grid-cols-[1.1fr_0.9fr] md:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3 text-sm font-semibold text-accent-light before:h-px before:w-7 before:bg-accent before:content-['']">
                The learning journey
              </div>
              <h2 className="max-w-[620px] text-[clamp(34px,4.5vw,54px)]">
                {programs.title}
              </h2>
            </div>
            <p className="max-w-[480px] text-white/70 md:justify-self-end">
              Each stage builds on the one before, helping students develop
              strong foundations and prepare for what comes next.
            </p>
          </div>

          <div>
            {programs.items.map((program, index) => (
              <article
                key={program.title}
                className="flex items-center gap-4 border-b border-white/15 py-6 sm:gap-6 sm:py-7"
              >
                <div className="w-[70px] shrink-0 sm:w-[100px]">
                  <span className="block font-serif text-[38px] leading-none text-accent-light">
                    0{index + 1}
                  </span>
                  <span className="mt-2 block text-[11px] font-semibold text-white/60">
                    {program.age}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="mb-1 text-[25px] text-white sm:text-[28px]">
                    {program.title}
                  </h3>
                  <p className="max-w-[620px] text-sm text-white/65 sm:text-[15px]">
                    {program.text}
                  </p>
                </div>
                <ImagePlaceholder
                  className="hidden h-20 w-20 shrink-0 border border-white/20 [&_svg]:h-10 [&_svg]:w-10 sm:grid"
                  rounded="rounded-full"
                />
              </article>
            ))}
          </div>
          <div className="mt-7 grid gap-4 border-t border-white/15 pt-5 md:grid-cols-2">
            {site.campuses.map((campus) => (
              <address
                key={campus.shortName}
                className="text-sm not-italic text-white/75"
              >
                <p className="font-semibold text-white">{campus.name}</p>
                <p className="mt-1">{campus.address}</p>
              </address>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-soft py-[72px] lg:py-[96px]">
        <Container>
          <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:items-end">
            <div>
              <Kicker className="text-primary before:bg-primary">
                What learning builds
              </Kicker>
              <h2 className="mt-4 max-w-[520px] text-[clamp(34px,4.4vw,56px)]">
                More than what students know.
              </h2>
            </div>
            <p className="max-w-[560px] text-muted md:justify-self-end">
              {about.text}
            </p>
          </div>

          <div className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {learningPillars.map((pillar, index) => (
              <article
                key={pillar.title}
                className="border-t border-primary/60 pt-5"
              >
                <span className="mb-4 block font-serif text-3xl text-primary">
                  0{index + 1}
                </span>
                <h3 className="mb-2 text-[22px]">{pillar.title}</h3>
                <p className="text-sm text-muted">{pillar.text}</p>
              </article>
            ))}
          </div>

          <div className="mt-12 flex items-center gap-4 border-t border-line pt-8">
            <ImagePlaceholder
              className="h-14 w-14 shrink-0 border border-white [&_svg]:h-7 [&_svg]:w-7"
              rounded="rounded-full"
            />
            <div>
              <p className="font-serif text-lg italic text-primary">
                “{about.quote}”
              </p>
              <span className="text-xs text-muted">
                From the Mate learning community
              </span>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-primary py-12 text-white lg:py-14">
        <Container className="flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-[680px]">
            <div className="mb-2 text-xs font-bold tracking-[0.14em] text-accent-light uppercase">
              Your next step
            </div>
            <h2 className="mb-2 text-[clamp(28px,3.6vw,42px)]">
              Find the right path for your child.
            </h2>
            <p className="text-sm text-white/70">
              Talk with our admissions team about the learning journey ahead.
            </p>
          </div>
          <Button href="/schedule-visit">Plan a visit</Button>
        </Container>
      </section>
    </main>
  );
}
