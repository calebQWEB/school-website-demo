import Container from "@/components/Container";
import VisitRequestForm from "@/components/VisitRequestForm";
import { site } from "@/lib/site";

export const metadata = {
  title: "Schedule a Visit",
  description:
    "Request a visit to Mate Nursery and Primary School or Mate Comprehensive High School in Ketu, Lagos.",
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
              Share your preferred date and the school you’d like to visit. The
              admissions team will get in touch to confirm a suitable time.
            </p>
            <div className="mt-5 space-y-4">
              {site.campuses.map((campus) => (
                <div key={campus.shortName} className="border-t border-line pt-3">
                  <p className="font-semibold">{campus.name}</p>
                  <p className="text-sm text-muted">{campus.address}</p>
                  <a
                    href={`tel:${campus.tel}`}
                    className="text-sm font-semibold text-primary underline decoration-primary underline-offset-4"
                  >
                    {campus.phone}
                  </a>
                </div>
              ))}
            </div>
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
          <VisitRequestForm email={site.email} campuses={site.campuses} />
        </Container>
      </section>
    </main>
  );
}
