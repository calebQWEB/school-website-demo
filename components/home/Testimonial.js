import Container from "@/components/Container";
import { testimonial } from "@/lib/content";

export default function Testimonial() {
  return (
    <section className="pb-[72px] lg:pb-[110px]">
      <Container>
        <div className="mx-auto max-w-[820px] text-center">
          <span className="block font-serif text-[90px] leading-[0.6] text-accent">
            “
          </span>
          <p className="mt-3.5 mb-6 font-serif text-[clamp(26px,3.4vw,38px)] leading-[1.3] tracking-[-0.01em]">
            {testimonial.text}
          </p>
          <span className="text-sm text-muted">{testimonial.by}</span>
        </div>
      </Container>
    </section>
  );
}
