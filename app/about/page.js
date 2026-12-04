import Button from "@/components/Button";
import Container from "@/components/Container";
import Image from "next/image";
import { Kicker } from "@/components/SectionHead";
import { about } from "@/lib/content";

export const metadata = {
  title: "About Us",
  description:
    "Learn about Mate Group of Schools, our vision and mission, and the leadership team supporting every learner.",
};

const leadershipTeam = [
  {
    role: "School leadership",
    title: "Head of School",
    name: "Oladipo Akinyemi",
    image: "/images/head-1.jpg",
    focus:
      "Guides the school’s direction and supports a caring, ambitious learning community.",
  },
  {
    role: "Early Years",
    title: "Early Years Lead",
    name: "Emeka Nwosu",
    image: "/images/head-2.webp",
    focus:
      "Supports a warm, play-based start where children build confidence and curiosity.",
  },
  {
    role: "Primary School",
    title: "Primary School Lead",
    name: "Folasade Balogun",
    image: "/images/head-3.webp",
    focus:
      "Helps students build strong foundations and become active, confident learners.",
  },
  {
    role: "Secondary School",
    title: "Secondary School Lead",
    name: "Amina Yusuf",
    image: "/images/head-4.webp",
    focus:
      "Supports subject learning, student wellbeing and preparation for future pathways.",
  },
];

const values = [
  {
    number: "01",
    title: "Curiosity",
    text: "We encourage students to ask questions, explore ideas and keep learning.",
  },
  {
    number: "02",
    title: "Care",
    text: "We build a community where every child is known, respected and supported.",
  },
  {
    number: "03",
    title: "Integrity",
    text: "We aim to act with honesty, responsibility and respect for others.",
  },
  {
    number: "04",
    title: "Growth",
    text: "We help learners develop confidence, resilience and a sense of possibility.",
  },
];

export default function AboutPage() {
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
              About Mate
            </Kicker>
            <h1 className="mt-5 mb-6 max-w-[680px] text-[clamp(42px,6.4vw,76px)]">
              A community built{" "}
              <em className="block italic text-primary">around every child.</em>
            </h1>
            <p className="mb-8 max-w-[570px] text-lg text-muted">
              {about.text} We bring Early Years, Primary and Secondary learners
              together in a supportive Nigerian school community.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href="#vision-mission">Our vision &amp; mission</Button>
              <Button href="#leadership" variant="outline">
                Meet the team
              </Button>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[26px] bg-linear-to-br from-primary-light to-primary p-7 text-white shadow-[0_30px_70px_-35px_rgba(12,26,54,0.65)] sm:p-9">
            <div
              className="pointer-events-none absolute -right-10 -bottom-16 h-56 w-56 rounded-full border border-accent-light/25"
              aria-hidden="true"
            />
            <Kicker className="text-accent-light before:bg-accent-light">
              Our belief
            </Kicker>
            <blockquote className="relative mt-5 font-serif text-[clamp(28px,3.8vw,40px)] leading-tight italic">
              “{about.quote}”
            </blockquote>
            <p className="relative mt-6 text-sm text-white/65">
              A school community where potential is recognised and nurtured.
            </p>
          </div>
        </Container>
      </section>

      <section
        id="vision-mission"
        className="scroll-mt-24 bg-white py-16 lg:py-20"
      >
        <Container>
          <div className="mb-9 max-w-[680px]">
            <Kicker className="text-primary before:bg-primary">
              Our direction
            </Kicker>
            <h2 className="mt-4 text-[clamp(34px,4.4vw,54px)]">
              Purpose in every stage of learning.
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <article className="rounded-[24px] bg-primary p-7 text-white sm:p-9">
              <span className="font-serif text-2xl text-accent-light">01</span>
              <h3 className="mt-5 mb-3 text-[28px]">Our vision</h3>
              <p className="max-w-[520px] text-white/75">
                To train and develop children who are God fearing, role model
                and who have great respect for their parents and country as a
                whole.
              </p>
            </article>
            <article className="rounded-[24px] border border-line bg-soft p-7 sm:p-9">
              <span className="font-serif text-2xl text-primary">02</span>
              <h3 className="mt-5 mb-3 text-[28px]">Our mission</h3>
              <p className="max-w-[520px] text-muted">
                Mate group of schools exists to provide moral, spiritual and
                academic training for the pupils through a fully integrated
                curriculum.
              </p>
            </article>
          </div>
        </Container>
      </section>

      <section className="bg-soft py-16 lg:py-20">
        <Container>
          <div className="mb-9 grid gap-6 md:grid-cols-[1fr_0.8fr] md:items-end">
            <div>
              <Kicker className="text-primary before:bg-primary">
                What guides us
              </Kicker>
              <h2 className="mt-4 max-w-[620px] text-[clamp(34px,4.4vw,54px)]">
                Values lived every day.
              </h2>
            </div>
            <p className="max-w-[500px] text-muted md:justify-self-end">
              These shared commitments shape how we learn, work together and
              care for our school community.
            </p>
          </div>
          <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <article
                key={value.number}
                className="border-t border-primary pt-4"
              >
                <span className="font-serif text-2xl text-primary">
                  {value.number}
                </span>
                <h3 className="mt-3 mb-2 text-[22px]">{value.title}</h3>
                <p className="text-sm text-muted">{value.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="leadership" className="scroll-mt-24 bg-white py-16 lg:py-20">
        <Container>
          <div className="mb-9 grid gap-6 md:grid-cols-[1fr_0.8fr] md:items-end">
            <div>
              <Kicker className="text-primary before:bg-primary">
                Meet the team
              </Kicker>
              <h2 className="mt-4 max-w-[620px] text-[clamp(34px,4.4vw,54px)]">
                Leadership with learners at heart.
              </h2>
            </div>
            <p className="max-w-[500px] text-muted md:justify-self-end">
              Our school leaders work across the stages to support students,
              families and staff.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {leadershipTeam.map((leader) => (
              <article
                key={leader.title}
                className="overflow-hidden rounded-[22px] border border-line bg-white"
              >
                <div className="relative aspect-[4/4.2]">
                  <Image
                    src={leader.image}
                    alt={`${leader.title} portrait`}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold tracking-[0.12em] text-primary uppercase">
                    {leader.role}
                  </p>
                  <h3 className="mt-2 text-[21px]">{leader.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-muted">
                    {leader.name}
                  </p>
                  <p className="mt-3 text-sm text-muted">{leader.focus}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-primary py-14 text-white lg:py-16">
        <Container className="flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-[680px]">
            <Kicker className="text-accent-light before:bg-accent-light">
              Discover Mate
            </Kicker>
            <h2 className="mt-4 mb-2 text-[clamp(30px,3.8vw,44px)]">
              See how our community learns and grows.
            </h2>
            <p className="text-white/70">
              Explore our learning stages or arrange a visit with the school.
            </p>
          </div>
          <Button href="/schedule-visit">Plan a visit</Button>
        </Container>
      </section>
    </main>
  );
}
