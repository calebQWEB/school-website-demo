import Button from "@/components/Button";
import ContactForm from "@/components/ContactForm";
import Container from "@/components/Container";
import { Kicker } from "@/components/SectionHead";
import { site } from "@/lib/site";

export const metadata = {
  title: "Contact",
  description:
    "Contact Mate Group of Schools by phone or email, find our Lagos address, or arrange a campus visit.",
};

const phoneHref = `tel:${site.phone.replace(/\s+/g, "")}`;

const contactMethods = [
  {
    label: "Call the school",
    value: site.phone,
    href: phoneHref,
    detail: "For questions that are easier to talk through.",
  },
  {
    label: "Email the school",
    value: site.email,
    href: `mailto:${site.email}`,
    detail: "Send a message whenever it suits you.",
  },
];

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
            <address className="rounded-[22px] border border-line bg-soft p-6 not-italic sm:p-8">
              <div className="grid gap-6 md:grid-cols-[1.15fr_1fr_1fr] md:items-center">
                <div className="flex items-start gap-4">
                  <span
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary text-accent-light"
                    aria-hidden="true"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                      <circle cx="12" cy="10" r="2.5" />
                    </svg>
                  </span>
                  <div>
                    <p className="mb-1 text-xs font-bold tracking-[0.12em] text-primary uppercase">
                      School address
                    </p>
                    <p className="text-lg font-semibold">{site.address}</p>
                    <p className="mt-1 text-sm text-muted">Lagos, Nigeria</p>
                  </div>
                </div>
                {contactMethods.map((method) => (
                  <div
                    key={method.label}
                    className="border-t border-line pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-6"
                  >
                    <p className="mb-1 text-xs font-bold tracking-[0.12em] text-primary uppercase">
                      {method.label}
                    </p>
                    <a
                      href={method.href}
                      className="break-all text-lg font-semibold text-primary transition hover:text-primary-light"
                    >
                      {method.value}
                    </a>
                    <p className="mt-1 text-sm text-muted">{method.detail}</p>
                  </div>
                ))}
              </div>
            </address>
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
