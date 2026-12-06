import Button from "@/components/Button";
import ContactForm from "@/components/ContactForm";
import Container from "@/components/Container";
import { Kicker } from "@/components/SectionHead";
import { site } from "@/lib/site";

export const metadata = {
  title: "Contact",
  description:
    "Contact Mate Nursery and Primary School or Mate Comprehensive High School at their Ketu campuses, or arrange a visit.",
};

export default function ContactPage() {
  return (
    <main>
      <section className="bg-white py-16 lg:py-20">
        <Container>
          <div className="mb-9 max-w-[660px]">
            <h1 className="mb-3 text-[clamp(34px,4.4vw,54px)]">
              Visit Mate in Lagos.
            </h1>
            <p className="text-muted">
              Contact us ahead of your visit so we can help you plan a suitable
              time.
            </p>
          </div>
          <div className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              {site.campuses.map((campus) => (
                <address
                  key={campus.shortName}
                  className="rounded-[22px] border border-line bg-soft p-6 not-italic sm:p-8"
                >
                  <p className="mb-1 text-xs font-bold tracking-[0.12em] text-primary uppercase">
                    {campus.shortName}
                  </p>
                  <p className="font-semibold">{campus.name}</p>
                  <p className="mt-1 text-sm text-muted">{campus.address}</p>
                  <a
                    href={`tel:${campus.tel}`}
                    className="mt-4 inline-block text-sm font-semibold text-primary transition hover:text-primary-light"
                  >
                    Call {campus.phone}
                  </a>
                </address>
              ))}
              <div className="rounded-[22px] border border-line bg-soft p-6 md:col-span-2 sm:p-8">
                <p className="mb-1 text-xs font-bold tracking-[0.12em] text-primary uppercase">
                  Email both schools
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="break-all text-lg font-semibold text-primary transition hover:text-primary-light"
                >
                  {site.email}
                </a>
                <p className="mt-1 text-sm text-muted">
                  Send a message whenever it suits you.
                </p>
              </div>
            </div>
            <div className="flex justify-end">
              <Button href="/schedule-visit">Plan a campus visit</Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-soft py-16 lg:py-20">
        <Container className="grid gap-9 md:grid-cols-[0.8fr_1.2fr] md:items-start">
          <div>
            <Kicker className="text-primary before:bg-primary">
              Send a message
            </Kicker>
            <h2 className="mt-4 mb-4 text-[clamp(34px,4.2vw,50px)]">
              What would you like to know?
            </h2>
            <p className="text-muted">
              Choose a topic and tell us a little about your question. Your
              email app will open with the message ready for you to review.
            </p>
            <p className="mt-5 text-sm text-muted">
              Prefer to write directly? Email{" "}
              <a
                href={`mailto:${site.email}`}
                className="font-semibold text-primary underline decoration-primary underline-offset-4"
              >
                {site.email}
              </a>
              .
            </p>
          </div>
          <ContactForm email={site.email} />
        </Container>
      </section>
    </main>
  );
}
