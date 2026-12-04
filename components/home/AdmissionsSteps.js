import Container from "@/components/Container";
import SectionHead from "@/components/SectionHead";
import Button from "@/components/Button";
import { admissions } from "@/lib/content";

export default function AdmissionsSteps() {
  return (
    <section
      id="admissions"
      className="bg-primary py-[72px] text-white lg:py-[110px]"
    >
      <Container>
        <SectionHead
          kicker={admissions.kicker}
          title={admissions.title}
          text={admissions.text}
          dark
        />
        <div className="grid border-t border-white/20 lg:grid-cols-3">
          {admissions.steps.map((s) => (
            <div
              key={s.n}
              className="border-b border-white/10 py-8 last:border-b-0 lg:mr-9 lg:border-r lg:border-b-0 lg:border-white/10 lg:py-0 lg:pt-9 lg:pr-9 lg:pb-2 lg:last:mr-0 lg:last:border-r-0"
            >
              <b className="block font-serif text-[56px] leading-none font-normal text-accent-light italic">
                {s.n}
              </b>
              <h3 className="mt-[18px] mb-2.5 text-[26px]">{s.title}</h3>
              <p className="mb-6 text-[15px] text-white/70">{s.text}</p>
              <Button href={s.href} variant="pill" size="sm">
                {s.cta}
              </Button>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
