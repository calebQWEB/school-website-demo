import Container from "@/components/Container";
import VisitRequestForm from "@/components/VisitRequestForm";
import { site } from "@/lib/site";

export const metadata = {
  title: "Schedule a Visit",
  description:
    "Request a campus visit at Mate Group of Schools and meet the team supporting your child's learning journey.",
};

export default function ScheduleVisitPage() {
  return (
    <main>
      <section
        id="visit-request"
        className="scroll-mt-24 bg-soft py-16 lg:py-20"
      >
        <Container className="grid gap-9 md:grid-cols-[0.8fr_1.2fr] md:items-start">
          <div>
            <h1 className="mb-4 text-[clamp(34px,4.2vw,50px)]">
              Tell us what works for your family.
            </h1>
            <p className="text-muted">
              Share your preferred date and the school stage you’re interested
              in. Our admissions team will get in touch to confirm a suitable
              time.
            </p>
            <p className="mt-5 text-sm text-muted">
              Your request is not confirmed until the school contacts you.
              Prefer to email directly?{" "}
              <a
                href={`mailto:${site.email}?subject=Campus%20visit%20request`}
                className="font-semibold text-primary underline decoration-primary underline-offset-4"
              >
                {site.email}
              </a>
              .
            </p>
          </div>
          <VisitRequestForm email={site.email} />
        </Container>
      </section>
    </main>
  );
}
