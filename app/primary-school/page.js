import Button from "@/components/Button";
import Container from "@/components/Container";
import Image from "next/image";
import { Kicker } from "@/components/SectionHead";
import YouTubeVideo from "@/components/YouTubeVideo";

export const metadata = {
  title: "Primary School",
  description:
    "Explore a rich Primary School experience for ages 5–11 at Mate Group of Schools, rooted in Nigerian life and learning.",
};

const learningAreas = [
  {
    number: "01",
    title: "English & communication",
    text: "Build confident reading, writing, listening and speaking skills.",
    example: "Share ideas through stories, discussion and clear writing.",
  },
  {
    number: "02",
    title: "Mathematics",
    text: "Develop number fluency, reasoning and practical problem-solving.",
    example: "Use prices in naira, measurement and everyday number puzzles.",
  },
  {
    number: "03",
    title: "Science & inquiry",
    text: "Ask questions, observe closely, test ideas and explain findings.",
    example: "Explore local plants, water, weather and living things.",
  },
  {
    number: "04",
    title: "Nigerian studies & humanities",
    text: "Learn about people, places, history, culture and civic life.",
    example: "Read maps and explore communities across Nigeria.",
  },
  {
    number: "05",
    title: "Digital & creative learning",
    text: "Use technology thoughtfully and turn ideas into creative work.",
    example: "Design, make, perform and practise responsible digital habits.",
  },
  {
    number: "06",
    title: "Wellbeing & physical growth",
    text: "Strengthen healthy habits, teamwork, confidence and resilience.",
    example: "Take part in movement, games and collaborative activities.",
  },
];

const dailyRhythm = [
  {
    title: "Welcome & morning check-in",
    text: "Settle in, connect with classmates and get ready to learn.",
  },
  {
    title: "Literacy & communication",
    text: "Read, write, listen and share ideas in different ways.",
  },
  {
    title: "Mathematics in action",
    text: "Practise core skills and apply them to everyday problems.",
  },
  {
    title: "Break, movement & wellbeing",
    text: "Recharge, play and build healthy friendships.",
  },
  {
    title: "Inquiry, projects & reflection",
    text: "Explore a topic, create together and reflect on new learning.",
  },
];

const activityPhotos = [
  {
    title: "Reading & discussion",
    text: "Sharing stories, asking questions and building confident voices.",
    image: "/images/Nigerian-2.png",
    imageAlt: "Primary School pupils reading and discussing a book",
  },
  {
    title: "Hands-on science",
    text: "Observing, testing ideas and recording what we discover.",
    image: "/images/Hands-On-2.png",
    imageAlt: "Primary School pupils taking part in a hands-on science activity",
  },
  {
    title: "Projects & creative work",
    text: "Making, designing and presenting ideas as a team.",
    image: "/images/Creative-2.png",
    imageAlt: "Primary School pupils collaborating on a creative project",
  },
];

const localLearning = [
  {
    title: "Maths in everyday life",
    text: "Market role-play and familiar shopping examples make number, money and measurement meaningful.",
  },
  {
    title: "Stories from Nigeria",
    text: "Books, histories and traditions from communities across Nigeria invite curiosity and conversation.",
  },
  {
    title: "Our environment",
    text: "Local maps, plants, weather and community spaces connect classroom learning to daily life.",
  },
];

export default function PrimarySchoolPage() {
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
              Primary School · Ages 5–11
            </Kicker>
            <h1 className="mt-5 mb-6 max-w-[680px] text-[clamp(42px,6.4vw,76px)]">
              Strong foundations.
              <em className="block italic text-primary">Wider horizons.</em>
            </h1>
            <p className="mb-8 max-w-[570px] text-lg text-muted">
              A lively, supportive place to strengthen core skills, explore
              new ideas and grow into a confident, thoughtful learner.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href="#learning-areas">Explore learning</Button>
              <Button href="/schedule-visit" variant="outline">
                Plan a visit
              </Button>
            </div>
            <p className="mt-7 text-sm text-muted">
              Learning connected to Nigerian stories, communities and everyday
              life.
            </p>
          </div>

          <figure className="relative mx-auto w-full max-w-[500px]">
            <YouTubeVideo
              videoId="C230yIS8g0c"
              title="Primary School"
              aspectRatio="portrait"
              className="mx-auto w-full max-w-[320px] rounded-[26px] shadow-[0_30px_70px_-35px_rgba(12,26,54,0.65)]"
            />
            <figcaption className="mt-3 text-xs text-muted">
              A glimpse into Primary School.
            </figcaption>
          </figure>
        </Container>
      </section>

      <section className="bg-primary py-16 text-white lg:py-20">
        <Container>
          <div className="grid gap-8 border-b border-white/15 pb-9 md:grid-cols-[1fr_0.8fr] md:items-end">
            <div>
              <Kicker className="text-accent-light before:bg-accent-light">
                A strong foundation
              </Kicker>
              <h2 className="mt-4 max-w-[650px] text-[clamp(34px,4.4vw,54px)]">
                Build knowledge. Make connections. Find a voice.
              </h2>
            </div>
            <p className="max-w-[510px] text-white/70 md:justify-self-end">
              Caring teachers and purposeful practice help students grow their
              skills, ask better questions and take pride in their progress.
            </p>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {[
              {
                title: "Confident foundations",
                text: "Strengthen literacy, numeracy and the habits that support learning.",
              },
              {
                title: "Curiosity in action",
                text: "Investigate ideas through experiments, projects and discussion.",
              },
              {
                title: "Growing independence",
                text: "Practise responsibility, teamwork and sharing original ideas.",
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
                Learning with purpose and possibility.
              </h2>
            </div>
            <p className="max-w-[500px] text-muted md:justify-self-end">
              Core subjects and wider experiences work together to help
              students understand more about themselves and the world around
              them.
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
        </Container>
      </section>

      <section id="day-at-mate" className="scroll-mt-24 bg-soft py-16 lg:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Kicker className="text-primary before:bg-primary">
              A day at Mate
            </Kicker>
            <h2 className="mt-4 mb-5 text-[clamp(34px,4.4vw,54px)]">
              Focus, friendship and time to explore.
            </h2>
            <p className="max-w-[480px] text-muted">
              A balanced school day gives students time for focused lessons,
              movement, collaboration and independent thinking.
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
                Classroom ideas, connected to real life.
              </h2>
            </div>
            <p className="max-w-[510px] text-white/70 md:justify-self-end">
              Familiar places, local stories and shared experiences give
              students meaningful ways to practise new skills.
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
                A peek into Primary School.
              </h2>
            </div>
            <p className="max-w-[430px] text-sm text-muted">
              Snapshots of projects, classroom moments and student discoveries.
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
              Let’s help them find their confidence.
            </h2>
            <p className="text-sm text-muted">
              Talk with our team about the right Primary School year group for
              your child.
            </p>
          </div>
          <Button href="/schedule-visit">Plan a visit</Button>
        </Container>
      </section>
    </main>
  );
}
