import Container from "@/components/Container";
import ApplyRequestForm from "@/components/ApplyRequestForm";
import { Kicker } from "@/components/SectionHead";
import { site } from "@/lib/site";

export const metadata = {
  title: "Apply Now",
  description:
    "Request application details from Mate Nursery and Primary School or Mate Comprehensive High School.",
};

const nextSteps = [
  "Admissions will reply with current application and fee information.",
  "The team can help you understand year-group placement and any next steps.",
  "You can then review the requirements and decide how you’d like to proceed.",
];

export default function ApplyNowPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-page py-14 lg:py-20">
        <div
          className="pointer-events-none absolute -top-20 right-[4%] h-72 w-72 rounded-full border border-primary/15 md:h-[420px] md:w-[420px]"
          aria-hidden="true"
        />
        <Container className="relative grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-start lg:gap-16">
          <div>
            <Kicker className="text-primary before:bg-primary">
              Admissions · Begin your enquiry
            </Kicker>
            <h1 className="mt-4 mb-5 text-[clamp(38px,5vw,60px)]">
              Take the first step towards Mate.
            </h1>
            <p className="mb-8 text-muted">
              Tell us a little about your family and the school stage you’re
              exploring. Our admissions team will share current application
              details and help you understand what comes next.
            </p>

            <div className="rounded-[22px] border border-line bg-white p-6 sm:p-7">
              <h2 className="text-[24px]">What happens next?</h2>
              <ol className="mt-4 space-y-4">
                {nextSteps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-soft font-serif text-primary">
                      {index + 1}
                    </span>
                    <span className="pt-0.5 text-sm text-muted">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <p className="mt-5 text-sm text-muted">
              Contact Admissions directly:
            </p>
            <ul className="mt-2 space-y-2 text-sm">
              {site.campuses.map((campus) => (
                <li key={campus.shortName}>
                  <span className="font-semibold">{campus.shortName}: </span>
                  <a
                    href={`tel:${campus.tel}`}
                    className="font-semibold text-primary underline decoration-primary underline-offset-4"
                  >
                    {campus.phone}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-sm text-muted">
              Email both schools{" "}
              <a
                href={`mailto:${site.email}?subject=Application%20details%20request`}
                className="font-semibold text-primary underline decoration-primary underline-offset-4"
              >
                {site.email}
              </a>
              .
            </p>
          </div>

          <ApplyRequestForm email={site.email} campuses={site.campuses} />
        </Container>
      </section>
    </main>
  );
}
