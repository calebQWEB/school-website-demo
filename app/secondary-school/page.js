import Button from "@/components/Button";
import Container from "@/components/Container";
import Image from "next/image";
import { Kicker } from "@/components/SectionHead";
import YouTubeVideo from "@/components/YouTubeVideo";

export const metadata = {
  title: "Secondary School",
  description:
    "Discover subject learning, examination preparation and future pathways for students aged 11–18 at Mate Group of Schools.",
};

const learningAreas = [
  {
    number: "01",
    title: "English & communication",
    text: "Read critically, write clearly, present ideas and listen with purpose.",
    example: "Build confidence in essays, discussion and research.",
  },
  {
    number: "02",
    title: "Mathematics & reasoning",
    text: "Develop fluency, logical thinking and multi-step problem-solving.",
    example: "Apply percentages, data and budgeting to everyday situations.",
  },
  {
    number: "03",
    title: "Sciences",
    text: "Deepen understanding through scientific concepts and investigation.",
    example: "Ask questions, work with evidence and explain conclusions.",
  },
  {
    number: "04",
    title: "Humanities & Nigerian studies",
    text: "Explore history, geography, civic life and diverse perspectives.",
    example: "Connect Nigerian communities and current issues to wider contexts.",
  },
  {
    number: "05",
    title: "Digital & applied learning",
    text: "Research responsibly, use digital tools and develop practical skills.",
    example: "Create, collaborate and evaluate information with care.",
  },
  {
    number: "06",
    title: "Wellbeing & leadership",
    text: "Strengthen self-management, healthy habits and positive teamwork.",
    example: "Take part in sport, enrichment activities and student leadership.",
  },
];

const pathways = [
  {
    number: "01",
    title: "Junior Secondary",
    years: "JSS 1–3",
    text: "Build broad subject foundations, effective study habits and confidence while discovering new interests.",
    focus: ["Core skills", "Learning strategies", "Exploration"],
  },
  {
    number: "02",
    title: "Senior Secondary",
    years: "SS 1–3",
    text: "Deepen subject knowledge, prepare for relevant examinations and plan for further study or work.",
    focus: ["Subject pathways", "Exam readiness", "Future planning"],
  },
];

const dailyRhythm = [
  {
    title: "Tutor time & daily briefing",
    text: "Check in, organise priorities and prepare for the school day.",
  },
  {
    title: "Focused subject lessons",
    text: "Build knowledge through teaching, practice and discussion.",
  },
  {
    title: "Practical & collaborative learning",
    text: "Use projects, investigations and group work to apply new ideas.",
  },
  {
    title: "Break, sport & enrichment",
    text: "Recharge, connect with peers and take part in wider school life.",
  },
  {
    title: "Reflection & next steps",
    text: "Review progress, ask for support and plan independent study.",
  },
];

const activityPhotos = [
  {
    title: "Science & investigation",
    text: "Testing ideas, recording evidence and learning from results.",
    image: "/images/Collaborative-3.png",
    imageAlt: "Secondary School students carrying out a science investigation",
  },
  {
    title: "Debate & communication",
    text: "Researching different views and presenting a clear argument.",
    image: "/images/Debate-3.png",
    imageAlt: "Secondary School student presenting an argument during a debate",
  },
  {
    title: "Projects & student life",
    text: "Working together through clubs, sport and creative challenges.",
    image: "/images/Project-3.png",
    imageAlt: "Secondary School students collaborating on a renewable energy project",
  },
];

const localLearning = [
  {
    title: "Nigerian perspectives",
    text: "Explore Nigerian history, communities and civic life alongside regional and global viewpoints.",
  },
  {
    title: "Skills for everyday life",
    text: "Use real-world examples—from budgeting in naira to analysing local data—to put learning into practice.",
  },
  {
    title: "Ideas for the future",
    text: "Connect subject knowledge with Nigerian industries, entrepreneurship and changing career pathways.",
  },
];

export default function SecondarySchoolPage() {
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
              Secondary School · Ages 11–18
            </Kicker>
            <h1 className="mt-5 mb-6 max-w-[680px] text-[clamp(42px,6.4vw,76px)]">
              Think deeply.{" "}
              <em className="block italic text-primary">Choose boldly.</em>
            </h1>
            <p className="mb-8 max-w-[570px] text-lg text-muted">
              A challenging, supportive environment where students deepen
              subject knowledge, grow in independence and prepare for what
              comes next.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href="#learning-areas">Explore learning</Button>
              <Button href="/schedule-visit" variant="outline">
                Plan a visit
              </Button>
            </div>
            <p className="mt-7 text-sm text-muted">
              Learning connected to Nigeria, the wider world and each
              student’s ambitions.
            </p>
          </div>

          <figure className="relative mx-auto w-full max-w-[500px]">
            <YouTubeVideo
              videoId="C230yIS8g0c"
              title="Secondary School"
              aspectRatio="portrait"
              className="mx-auto w-full max-w-[320px] rounded-[26px] shadow-[0_30px_70px_-35px_rgba(12,26,54,0.65)]"
            />
            <figcaption className="mt-3 text-xs text-muted">
              A glimpse into Secondary School.
            </figcaption>
          </figure>
        </Container>
      </section>

      <section className="bg-primary py-16 text-white lg:py-20">
        <Container>
          <div className="grid gap-8 border-b border-white/15 pb-9 md:grid-cols-[1fr_0.8fr] md:items-end">
            <div>
              <Kicker className="text-accent-light before:bg-accent-light">
                A pathway with purpose
              </Kicker>
              <h2 className="mt-4 max-w-[650px] text-[clamp(34px,4.4vw,54px)]">
                High expectations. Personal support.
              </h2>
            </div>
            <p className="max-w-[510px] text-white/70 md:justify-self-end">
              Strong teaching, useful feedback and mentoring help young people
              take ownership of their learning while knowing where to turn for
              support.
            </p>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {[
              {
                title: "Deepen understanding",
                text: "Go beyond recall to explain, question and apply ideas.",
              },
              {
                title: "Prepare with confidence",
                text: "Build study strategies and practise for relevant assessments.",
              },
              {
                title: "Plan the next step",
                text: "Explore further study, careers and personal strengths.",
              },
            ].map((principle, index) => (
              <article
                key={principle.title}
                className="border-t border-accent/70 pt-4"
              >
                <span className="font-serif text-2xl text-accent-light">
                  0{index + 1}
                </span>
                <h3 className="mt-3 mb-2 text-[22px]">{principle.title}</h3>
                <p className="text-sm text-white/65">{principle.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="learning-areas" className="scroll-mt-24 bg-white py-16 lg:py-20">
        <Container>
          <div className="mb-9 grid gap-6 md:grid-cols-[1fr_0.8fr] md:items-end">
            <div>
              <Kicker className="text-primary before:bg-primary">
                What students explore
              </Kicker>
              <h2 className="mt-4 max-w-[620px] text-[clamp(34px,4.4vw,54px)]">
                Knowledge for a changing world.
              </h2>
            </div>
            <p className="max-w-[500px] text-muted md:justify-self-end">
              A broad academic foundation develops alongside the skills to
              think critically, work with others and make informed choices.
            </p>
          </div>
          <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {learningAreas.map((area) => (
              <article
                key={area.number}
                className="border-t border-line pt-4"
              >
                <span className="font-serif text-2xl text-primary">
                  {area.number}
                </span>
                <h3 className="mt-3 mb-2 text-[21px]">{area.title}</h3>
                <p className="mb-3 text-sm text-muted">{area.text}</p>
                <p className="text-xs font-semibold text-primary/75">
                  {area.example}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-7 space-y-3 border-t border-line pt-5 text-sm text-muted">
            <p>
              High School facilities include Chemistry, Physics and Biology
              laboratories, plus a computer room.
            </p>
            <p>
              Students have sat state and national exams at the junior level
              since 2002, and WAEC and NECO since 2005.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-soft py-16 lg:py-20">
        <Container>
          <div className="mb-9 grid gap-6 md:grid-cols-[1fr_0.8fr] md:items-end">
            <div>
              <Kicker>Junior to Senior Secondary</Kicker>
              <h2 className="mt-4 max-w-[620px] text-[clamp(34px,4.4vw,54px)]">
                A clear route through the years.
              </h2>
            </div>
            <p className="max-w-[500px] text-muted md:justify-self-end">
              Students move from a broad foundation to focused study and
              planning for the next stage.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {pathways.map((pathway) => (
              <article
                key={pathway.number}
                className="rounded-[22px] border border-line bg-white p-6 sm:p-8"
              >
                <div className="mb-7 flex items-center justify-between">
                  <span className="font-serif text-3xl text-primary">
                    {pathway.number}
                  </span>
                  <span className="rounded-full bg-soft px-3 py-1 text-xs font-bold text-muted">
                    {pathway.years}
                  </span>
                </div>
                <h3 className="mb-3 text-[26px]">{pathway.title}</h3>
                <p className="mb-5 text-sm text-muted">{pathway.text}</p>
                <div className="flex flex-wrap gap-2">
                  {pathway.focus.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-primary/75"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="mt-5 text-xs text-muted">
            Subject choices and examination preparation are guided by the
            student’s year group and the school’s approved curriculum.
          </p>
        </Container>
      </section>

      <section id="day-at-mate" className="scroll-mt-24 bg-white py-16 lg:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Kicker className="text-primary before:bg-primary">
              A day at Mate
            </Kicker>
            <h2 className="mt-4 mb-5 text-[clamp(34px,4.4vw,54px)]">
              Challenge, balance and room to grow.
            </h2>
            <p className="max-w-[480px] text-muted">
              A sample day blends focused lessons with practical work,
              movement, enrichment and time to reflect.
            </p>
            <p className="mt-4 text-xs font-semibold text-muted">
              A sample daily rhythm; lessons and activities vary by year group.
            </p>
          </div>
          <ol className="divide-y divide-primary/10 border-y border-primary/10">
            {dailyRhythm.map((moment, index) => (
              <li
                key={moment.title}
                className="grid gap-2 py-4 sm:grid-cols-[52px_1fr] sm:gap-4"
              >
                <span className="font-serif text-2xl text-primary">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="mb-1 text-[19px]">{moment.title}</h3>
                  <p className="text-sm text-muted">{moment.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-primary py-16 text-white lg:py-20">
        <Container>
          <div className="grid gap-8 border-b border-white/15 pb-8 md:grid-cols-[1fr_0.8fr] md:items-end">
            <div>
              <Kicker className="text-accent-light before:bg-accent-light">
                Rooted in Nigeria
              </Kicker>
              <h2 className="mt-4 max-w-[640px] text-[clamp(34px,4.4vw,54px)]">
                Local insight. Wider perspective.
              </h2>
            </div>
            <p className="max-w-[510px] text-white/70 md:justify-self-end">
              Students connect classroom learning to Nigerian communities,
              opportunities and challenges—and to the world beyond.
            </p>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {localLearning.map((example) => (
              <article
                key={example.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <h3 className="mb-2 text-[20px]">{example.title}</h3>
                <p className="text-sm text-white/65">{example.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-page py-16 lg:py-20">
        <Container>
          <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
            <div>
              <Kicker className="text-primary before:bg-primary">
                Learning in action
              </Kicker>
              <h2 className="mt-4 text-[clamp(34px,4.4vw,54px)]">
                A peek into Secondary School.
              </h2>
            </div>
            <p className="max-w-[430px] text-sm text-muted">
              Snapshots of projects, student ideas and moments from school life.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {activityPhotos.map((photo) => (
              <figure
                key={photo.title}
                className="overflow-hidden rounded-[22px] border border-line bg-white"
              >
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={photo.image}
                    alt={photo.imageAlt}
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="p-5">
                  <h3 className="mb-1 text-[20px]">{photo.title}</h3>
                  <p className="text-sm text-muted">{photo.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-soft py-14 lg:py-16">
        <Container className="flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-[680px]">
            <Kicker className="text-primary before:bg-primary">
              Start a conversation
            </Kicker>
            <h2 className="mt-4 mb-2 text-[clamp(30px,3.8vw,44px)]">
              Help them prepare for what’s next.
            </h2>
            <p className="text-sm text-muted">
              Talk with our team about the right Secondary School pathway for
              your child.
            </p>
          </div>
          <Button href="/schedule-visit">Plan a visit</Button>
        </Container>
      </section>
    </main>
  );
}
