import Button from "@/components/Button";
import Container from "@/components/Container";
import Image from "next/image";
import { Kicker } from "@/components/SectionHead";
import { about } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata = {
  title: "About Us",
  description:
    "Learn about MNPS and MCHS, Christian schools founded by Ven. & Mrs. V.S. Adenugba, with an international curriculum and moral and spiritual emphasis.",
};

const leadershipTeam = [
  { image: "/images/head-1.jpg" },
  { image: "/images/head-2.webp" },
  { image: "/images/head-3.webp" },
  { image: "/images/head-4.webp" },
];

const values = about.coreValues;
// TODO: Confirm leadership names, roles and profile details with the school.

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
            <p className="mb-4 max-w-[570px] text-lg text-muted">
              {about.text}
            </p>
            <p className="mb-4 max-w-[570px] text-sm text-muted">
              {about.history}
            </p>
            <p className="mb-4 max-w-[570px] text-sm text-muted">
              {about.admissionStatement}
            </p>
            <p className="mb-8 max-w-[570px] text-sm text-muted">
              {about.purpose}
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
              Vision and mission.
            </h2>
            <p className="mt-4 text-muted">
              <span className="font-semibold text-primary">Motto:</span>{" "}
              {about.motto}
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <article className="rounded-[24px] bg-primary p-7 text-white sm:p-9">
              <span className="font-serif text-2xl text-accent-light">01</span>
              <h3 className="mt-5 mb-3 text-[28px]">Our vision</h3>
              <p className="max-w-[520px] text-white/75">{about.vision}</p>
            </article>
            <article className="rounded-[24px] border border-line bg-soft p-7 sm:p-9">
              <span className="font-serif text-2xl text-primary">02</span>
              <h3 className="mt-5 mb-3 text-[28px]">Our mission</h3>
              <p className="max-w-[520px] text-muted">{about.mission}</p>
            </article>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {site.campuses.map((campus) => (
              <address
                key={campus.shortName}
                className="border-t border-line pt-4 text-sm not-italic"
              >
                <p className="font-semibold text-primary">{campus.name}</p>
                <p className="mt-1 text-muted">{campus.address}</p>
              </address>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-soft py-16 lg:py-20">
        <Container>
          <div className="mb-9 grid gap-6 md:grid-cols-[1fr_0.8fr] md:items-end">
            <div>
              <Kicker className="text-primary before:bg-primary">
                Core Values
              </Kicker>
              <h2 className="mt-4 max-w-[620px] text-[clamp(34px,4.4vw,54px)]">
                Discipline, Commitment, Diligence and Spiritual Development.
              </h2>
            </div>
            <p className="max-w-[500px] text-muted md:justify-self-end">
              We offer boarding house to children from age 4 and above.
              Boarders are expected to bring a medical certificate of fitness
              when coming to the hostel.
            </p>
          </div>
          <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <article
                key={value}
                className="border-t border-primary pt-4"
              >
                <span className="font-serif text-2xl text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 mb-2 text-[22px]">{value}</h3>
              </article>
            ))}
          </div>
          <p className="mt-7 text-sm text-muted">Mate means “God’s help”.</p>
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
              Leadership names, roles and profile details will be added
              after confirmation with the school.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {leadershipTeam.map((leader) => (
              <article
                key={leader.image}
                className="overflow-hidden rounded-[22px] border border-line bg-white"
              >
                <div className="relative aspect-[4/4.2]">
                  <Image
                    src={leader.image}
                    alt="Mate school leadership portrait"
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold tracking-[0.12em] text-primary uppercase">
                    Leadership
                  </p>
                  <h3 className="mt-2 text-[21px]">Name to be confirmed</h3>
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
