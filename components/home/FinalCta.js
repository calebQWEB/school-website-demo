import Container from "@/components/Container";
import Button from "@/components/Button";
import { finalCta } from "@/lib/content";

export default function FinalCta() {
  return (
    <section>
      <Container>
        <div className="relative flex flex-wrap items-center justify-between gap-7 overflow-hidden rounded-[28px] bg-linear-[120deg] from-primary to-primary-glow px-7 py-11 text-white lg:px-14 lg:py-16">
          <span className="absolute -top-20 -right-20 h-80 w-80 rounded-full border border-accent-light/35 ring-[40px] ring-accent-light/5" />
          <div>
            <h2 className="mb-2.5 max-w-[560px] text-[clamp(30px,3.8vw,46px)]">
              {finalCta.title}
            </h2>
            <p className="opacity-80">{finalCta.text}</p>
          </div>
          <Button href="/apply-now" className="relative z-10">
            {finalCta.button}
          </Button>
        </div>
      </Container>
    </section>
  );
}
