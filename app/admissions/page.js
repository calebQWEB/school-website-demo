import Button from "@/components/Button";
import Container from "@/components/Container";
import SectionHead, { Kicker } from "@/components/SectionHead";
import { site } from "@/lib/site";

export const metadata = {
  title: "Admissions",
  description:
    "Learn about joining Mate Group of Schools, admission steps, school stages, application preparation and fee information.",
};

const admissionSteps = [
  {
    number: "01",
    title: "Make an enquiry",
    text: "Tell us your child’s age and year group of interest. Request the application details and current fee guide.",
  },
  {
    number: "02",
    title: "Arrange a visit",
    text: "Get a feel for the school, meet the team and ask questions about your child’s next stage.",
  },
  {
    number: "03",
    title: "Share an application",
    text: "Follow the application instructions provided by the admissions team and send the requested documents.",
  },
  {
    number: "04",
    title: "Discuss placement",
    text: "The school will explain any age-appropriate conversation or assessment used to understand learning needs.",
  },
  {
    number: "05",
    title: "Review next steps",
    text: "If a suitable place is available, the admissions team will share the offer, enrolment steps and relevant dates.",
  },
];

const schoolStages = [
  {
    age: "Ages 2–5",
    title: "Early Years",
    text: "A warm, play-based beginning that builds confidence, communication and curiosity.",
    href: "/early-years",
    link: "Explore Early Years",
  },
  {
    age: "Ages 5–11",
    title: "Primary School",
    text: "Strong foundations in literacy, numeracy and inquiry, with room to discover new interests.",
    href: "/primary-school",
    link: "Explore Primary School",
  },
  {
    age: "Ages 11–18",
    title: "Secondary School",
    text: "A broad academic foundation, subject development and support for planning what comes next.",
    href: "/secondary-school",
    link: "Explore Secondary School",
  },
];

const preparationList = [
  "Your child’s full name, date of birth and year group of interest",
  "Recent school reports, if your child is transferring from another school",
  "Birth certificate or other age documentation, if requested",
  "Any learning, health or support information the school should know",
];

const admissionsFaqs = [
  {
    question: "Does every applicant take an assessment?",
    answer:
      "The admissions team will explain any age-appropriate conversation or assessment for your child’s year group. It is intended to help the school understand placement and support needs.",
  },
  {
    question: "Can a student transfer from another school?",
    answer:
      "Families can enquire about transfer placement. The year group and availability of a suitable place will need to be confirmed with the admissions team.",
  },
  {
    question: "What documents should we prepare?",
    answer:
      "Start with the details and recent reports listed above. The admissions team will confirm the exact documents needed for your child’s application.",
  },
  {
    question: "How do I find out about fees?",
    answer:
      "Request the current fee guide from the admissions team. It will provide the relevant tuition and any applicable additional charges for the school year.",
  },
];

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="m3 6 5 5 5-5" />
    </svg>
  );
}

export default function AdmissionsPage() {
  const feeGuideHref = `mailto:${site.email}?subject=Request%20for%20current%20fee%20guide`;

  return (
    <main>
      <section id="enquire" className="relative overflow-hidden bg-page">
        <div
          className="pointer-events-none absolute -top-20 right-[4%] h-72 w-72 rounded-full border border-primary/15 md:h-[420px] md:w-[420px]"
          aria-hidden="true"
        />
        <Container className="relative grid gap-12 py-16 md:grid-cols-[1.05fr_0.95fr] md:items-center lg:gap-16 lg:py-24">
          <div>
            <Kicker className="text-primary before:bg-primary">
              Admissions · A place to grow
            </Kicker>
            <h1 className="mt-5 mb-6 max-w-[680px] text-[clamp(42px,6.4vw,76px)]">
              A good school fit{" "}
              <em className="block italic text-primary">
                starts with a conversation.
              </em>
            </h1>
            <p className="mb-8 max-w-[570px] text-lg text-muted">
              Explore the right stage for your child, meet our team and get
              clear guidance on the steps to joining Mate.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href="/apply-now">Request application details</Button>
              <Button href="#application-process" variant="outline">
                See how it works
              </Button>
            </div>
            <p className="mt-7 text-sm text-muted">
              Placement depends on your child’s needs and year-group
              availability.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px] rounded-[26px] bg-primary p-7 text-white shadow-[0_30px_70px_-35px_rgba(12,26,54,0.65)] sm:p-9">
            <Kicker className="text-accent-light before:bg-accent-light">
              Your next steps
            </Kicker>
            <h2 className="mt-4 mb-6 text-[clamp(28px,3.8vw,40px)]">
              Start with what matters to your family.
            </h2>
            <ul className="divide-y divide-white/15">
              {[
                "Find the right learning stage",
                "Ask questions and visit",
                "Get application and fee details",
              ].map((item, index) => (
                <li key={item} className="flex items-center gap-4 py-4">
                  <span className="font-serif text-2xl text-accent-light">
                    0{index + 1}
                  </span>
                  <span className="text-sm text-white/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section
        id="application-process"
        className="scroll-mt-24 bg-white py-16 lg:py-20"
      >
        <Container>
          <SectionHead
            kicker="A clear process"
            kickerClassName="text-primary before:bg-primary"
            title="From first enquiry to first day."
            text="Our admissions team will guide you through each stage and let you know what to prepare."
          />
          <ol className="grid gap-7 border-t border-line pt-7 sm:grid-cols-2 lg:grid-cols-5">
            {admissionSteps.map((step) => (
              <li key={step.number} className="border-t border-primary pt-4">
                <span className="font-serif text-2xl text-primary">
                  {step.number}
                </span>
                <h3 className="mt-3 mb-2 text-[21px]">{step.title}</h3>
                <p className="text-sm text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-soft py-16 lg:py-20">
        <Container>
          <SectionHead
            kicker="Choose a learning stage"
            kickerClassName="text-primary before:bg-primary"
            title="A pathway for every age."
            text="Tell us about your child’s age and current year group. We’ll help you understand the appropriate entry point."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {schoolStages.map((stage, index) => (
              <article
                key={stage.title}
                className="flex flex-col rounded-[22px] border border-line bg-white p-6 sm:p-7"
              >
                <span className="font-serif text-2xl text-primary">
                  0{index + 1}
                </span>
                <p className="mt-5 text-xs font-bold tracking-[0.12em] text-muted uppercase">
                  {stage.age}
                </p>
                <h3 className="mt-2 mb-3 text-[26px]">{stage.title}</h3>
                <p className="mb-6 flex-1 text-sm text-muted">{stage.text}</p>
                <Button
                  href={stage.href}
                  variant="outline"
                  className="self-start"
                >
                  {stage.link}
                </Button>
              </article>
            ))}
          </div>
          <p className="mt-5 text-sm text-muted">
            Age ranges are a guide; final year-group placement is confirmed by
            the school.
          </p>
          <p className="mt-3 text-sm text-muted">
            The High School’s Year 7 Common Entrance exam is held in March,
            April and May.
          </p>
        </Container>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <Container className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-start">
          <div>
            <Kicker className="text-primary before:bg-primary">
              Getting prepared
            </Kicker>
            <h2 className="mt-4 mb-4 text-[clamp(34px,4.2vw,50px)]">
              A few details to have handy.
            </h2>
            <p className="text-muted">
              This is a helpful starting point, not a final document
              requirement. The admissions team will confirm what is needed for
              your child.
            </p>
          </div>
          <div>
            <ul className="divide-y divide-line border-y border-line">
              {preparationList.map((item) => (
                <li key={item} className="flex gap-4 py-4">
                  <span
                    className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-soft text-xs font-bold text-primary"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  <span className="text-sm text-muted">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-muted">
              We offer boarding house to children from age 4 and above. Boarders
              are expected to bring a medical certificate of fitness when
              coming to the hostel.
            </p>
            <p className="mt-4 text-sm text-muted">
              The schools’ prospectus is available for purchase at the
              administration offices on the school premises.
            </p>
          </div>
        </Container>
      </section>

      <section
        id="fees"
        className="scroll-mt-24 bg-primary py-16 text-white lg:py-20"
      >
        <Container className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div className="max-w-[700px]">
            <Kicker className="text-accent-light before:bg-accent-light">
              Fee information
            </Kicker>
            <h2 className="mt-4 mb-4 text-[clamp(34px,4.2vw,50px)]">
              Get the current fee guide.
            </h2>
            <p className="text-white/70">
              Fees can vary by stage and school year. Request the latest guide
              from Admissions for tuition and any applicable additional
              charges before making your plans.
            </p>
          </div>
          <Button href={feeGuideHref}>Request fee guide</Button>
        </Container>
      </section>

      <section className="bg-soft py-16 lg:py-20">
        <Container>
          <SectionHead
            kicker="Good to know"
            kickerClassName="text-primary before:bg-primary"
            title="Questions families often ask."
            text="If you need guidance specific to your child, contact the admissions team."
          />
          <div className="mx-auto max-w-[850px] divide-y divide-line border-y border-line">
            {admissionsFaqs.map((faq) => (
              <details key={faq.question} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-left font-semibold marker:content-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <ArrowIcon />
                </summary>
                <p className="max-w-[740px] pb-5 pr-8 text-sm text-muted">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section id="book-visit" className="bg-white py-16 lg:py-20">
        <Container>
          <div className="relative flex flex-wrap items-center justify-between gap-7 overflow-hidden rounded-[28px] bg-linear-[120deg] from-primary to-primary-glow px-7 py-11 text-white lg:px-14 lg:py-16">
            <span
              className="pointer-events-none absolute -top-20 -right-20 h-80 w-80 rounded-full border border-accent-light/35 ring-[40px] ring-accent-light/5"
              aria-hidden="true"
            />
            <div className="relative z-10 max-w-[620px]">
              <Kicker className="text-accent-light before:bg-accent-light">
                Take the next step
              </Kicker>
              <h2 className="mt-4 mb-3 text-[clamp(30px,3.8vw,46px)]">
                Come and see if Mate feels right for your family.
              </h2>
              <p className="text-white/75">
                Tell us when you’d like to visit and our admissions team will
                follow up to confirm a suitable time.
              </p>
            </div>
            <Button href="/schedule-visit" className="relative z-10">
              Schedule a visit
            </Button>
          </div>
        </Container>
      </section>
    </main>
  );
}
