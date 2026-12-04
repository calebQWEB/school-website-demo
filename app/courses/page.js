import Button from "@/components/Button";
import Container from "@/components/Container";
import { Kicker } from "@/components/SectionHead";

export const metadata = {
  title: "Courses",
  description:
    "Explore learning from Early Years through Primary and Secondary School at Mate Group of Schools.",
};

const stages = [
  {
    id: "early-years",
    number: "01",
    age: "Ages 2–5",
    title: "Early Years",
    intro:
      "A warm, play-based start where curiosity, communication and confidence grow together.",
    focusTitle: "Learning through discovery",
    focus: [
      {
        title: "Language & communication",
        text: "Stories, songs, conversation and early reading.",
      },
      {
        title: "Early maths & discovery",
        text: "Numbers, patterns and hands-on exploration.",
      },
      {
        title: "Creative expression",
        text: "Art, music and imaginative play.",
      },
      {
        title: "Growing together",
        text: "Movement, cooperation and social confidence.",
      },
    ],
    action: "Explore Early Years",
    actionHref: "/early-years",
    sectionClass: "bg-soft",
  },
  {
    id: "primary-school",
    number: "02",
    age: "Ages 5–11",
    title: "Primary School",
    intro:
      "Strong foundations in literacy, numeracy and science, brought to life through hands-on learning and projects.",
    focusTitle: "Building knowledge and skills",
    focus: [
      {
        title: "Literacy & language",
        text: "Reading, writing and sharing ideas with confidence.",
      },
      {
        title: "Mathematics",
        text: "Number fluency, reasoning and problem-solving.",
      },
      {
        title: "Science & inquiry",
        text: "Asking questions, investigating and making connections.",
      },
      {
        title: "Creative learning",
        text: "Arts, technology, collaboration and discovery.",
      },
    ],
    action: "Explore Primary School",
    actionHref: "/primary-school",
    sectionClass: "bg-white",
  },
  {
    id: "secondary-school",
    number: "03",
    age: "Ages 11–18",
    title: "Secondary School",
    intro:
      "Deeper subject learning, rigorous exam preparation and personal guidance help students plan confidently for what comes next.",
    focusTitle: "Preparing for what comes next",
    focus: [
      {
        title: "Subject knowledge",
        text: "Learning across languages, mathematics, sciences and humanities.",
      },
      {
        title: "Independent thinking",
        text: "Research, discussion and applying ideas to new challenges.",
      },
      {
        title: "Exam preparation",
        text: "Structured revision, practice and mentoring.",
      },
      {
        title: "Future planning",
        text: "Career guidance and preparation for university pathways.",
      },
    ],
    action: "Explore Secondary School",
    actionHref: "/secondary-school",
    sectionClass: "bg-primary text-white",
    dark: true,
  },
];

export default function CoursesPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-page">
        <div
          className="pointer-events-none absolute -top-20 right-[4%] h-72 w-72 rounded-full border border-primary/15 md:h-[420px] md:w-[420px]"
          aria-hidden="true"
        />
        <Container className="relative grid gap-12 py-16 md:grid-cols-[1.05fr_0.95fr] md:items-center lg:gap-16 lg:py-24">
          <div>
            <Kicker className="text-primary before:bg-primary">
              Courses & learning pathways
            </Kicker>
            <h1 className="mt-5 mb-6 max-w-[680px] text-[clamp(42px,6.4vw,76px)]">
              One journey,
              <em className="block italic text-primary">three stages.</em>
            </h1>
            <p className="mb-8 max-w-[570px] text-lg text-muted">
              From a child’s first discoveries to confident preparation for
              adult life, learning at Mate grows with every student.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href="#courses">Explore the courses</Button>
              <Button href="/schedule-visit" variant="outline">
                Plan a visit
              </Button>
            </div>
            <p className="mt-8 text-xs font-bold tracking-[0.14em] text-muted uppercase">
              Early Years <span className="mx-2 text-primary-light">/</span>{" "}
              Primary
              <span className="mx-2 text-primary-light">/</span> Secondary
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div
              className="absolute -right-4 -bottom-4 h-full w-full rounded-[28px] border border-primary/30"
              aria-hidden="true"
            />
            <div className="relative rounded-[28px] bg-primary p-6 text-white shadow-[0_30px_70px_-35px_rgba(12,26,54,0.65)] sm:p-8">
              <div className="mb-5 text-xs font-bold tracking-[0.16em] text-accent-light uppercase">
                The learning journey
              </div>
              <div className="divide-y divide-white/15">
                {stages.map((stage) => (
                  <a
                    key={stage.id}
                    href={`#${stage.id}`}
                    className="group flex items-center gap-4 py-5 first:pt-1 last:pb-1"
                  >
                    <span className="font-serif text-3xl text-accent-light">
                      {stage.number}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-semibold">
                        {stage.title}
                      </span>
                      <span className="text-sm text-white/60">{stage.age}</span>
                    </span>
                    <span
                      className="text-xl text-white/55 transition group-hover:translate-x-1 group-hover:text-accent-light"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section id="courses" className="scroll-mt-24">
        <div className="bg-page py-14 lg:py-16">
          <Container className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <Kicker className="text-primary before:bg-primary">
                Explore the courses
              </Kicker>
              <h2 className="mt-4 text-[clamp(34px,4.4vw,54px)]">
                Find their next step.
              </h2>
            </div>
            <p className="max-w-[420px] text-sm text-muted">
              Three age-appropriate stages. One supportive learning journey.
            </p>
          </Container>
        </div>

        {stages.map((stage) => (
          <section
            key={stage.id}
            id={stage.id}
            className={`scroll-mt-24 border-t border-line py-16 lg:py-24 ${
              stage.sectionClass
            } ${stage.dark ? "border-white/10" : ""}`}
          >
            <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div>
                <div
                  className={`mb-5 inline-flex items-center gap-3 rounded-full border px-4 py-2 text-xs font-bold tracking-[0.1em] uppercase ${
                    stage.dark
                      ? "border-white/20 text-white/75"
                      : "border-line text-muted"
                  }`}
                >
                  <span
                    className={`font-serif text-lg ${
                      stage.dark ? "text-accent-light" : "text-primary"
                    }`}
                  >
                    {stage.number}
                  </span>
                  <span>{stage.age}</span>
                </div>
                <h2 className="mb-5 text-[clamp(38px,5vw,60px)]">
                  {stage.title}
                </h2>
                <p
                  className={`max-w-[470px] text-[16px] ${
                    stage.dark ? "text-white/70" : "text-muted"
                  }`}
                >
                  {stage.intro}
                </p>
                <a
                  href={stage.actionHref ?? "/schedule-visit"}
                  className={`mt-7 inline-flex items-center gap-2 border-b pb-1 text-sm font-bold transition ${
                    stage.dark
                      ? "border-accent-light text-white hover:text-accent-light"
                      : "border-primary text-primary hover:text-primary-light"
                  }`}
                >
                  {stage.action ?? `Ask about ${stage.title}`}
                  <span aria-hidden="true">→</span>
                </a>
              </div>

              <div
                className={`rounded-[24px] border p-6 sm:p-8 ${
                  stage.dark
                    ? "border-white/10 bg-white/5"
                    : "border-line bg-white"
                }`}
              >
                <Kicker
                  className={
                    stage.dark
                      ? "text-accent-light before:bg-accent-light"
                      : "text-primary before:bg-primary"
                  }
                >
                  Learning focus
                </Kicker>
                <h3 className="mt-4 mb-6 text-[26px]">{stage.focusTitle}</h3>
                <div className="grid gap-x-7 sm:grid-cols-2">
                  {stage.focus.map((area, index) => (
                    <article
                      key={area.title}
                      className={`border-t py-4 ${
                        stage.dark ? "border-white/15" : "border-line"
                      }`}
                    >
                      <span
                        className={`mb-2 block text-xs font-bold ${
                          stage.dark ? "text-accent-light" : "text-primary"
                        }`}
                      >
                        0{index + 1}
                      </span>
                      <h4 className="mb-1 text-sm font-bold">{area.title}</h4>
                      <p
                        className={`text-sm ${
                          stage.dark ? "text-white/65" : "text-muted"
                        }`}
                      >
                        {area.text}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </Container>
          </section>
        ))}
      </section>

      <section className="bg-soft py-14 lg:py-16">
        <Container className="flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-[680px]">
            <Kicker className="text-primary before:bg-primary">
              Your next step
            </Kicker>
            <h2 className="mt-4 mb-2 text-[clamp(30px,3.8vw,44px)]">
              Let’s find the right fit.
            </h2>
            <p className="text-sm text-muted">
              Speak with our team about the stage that’s right for your child.
            </p>
          </div>
          <Button href="/admissions#enquire">Talk to admissions</Button>
        </Container>
      </section>
    </main>
  );
}
