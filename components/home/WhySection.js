import Image from "next/image";
import Container from "@/components/Container";
import { Kicker } from "@/components/SectionHead";
import { about } from "@/lib/content";

export default function WhySection() {
  return (
    <section id="about" className="pt-[72px] lg:pt-[110px]">
      <Container>
        <div className="grid overflow-hidden rounded-3xl shadow-[0_30px_70px_-30px_rgba(8,16,40,0.35)] lg:grid-cols-2">
          <div className="relative min-h-[300px] overflow-hidden bg-primary lg:min-h-[440px]">
            <Image
              src="/images/schools-1.png"
              alt="Students and teachers gathered outside their school"
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-linear-to-t from-black/90 via-black/25 to-transparent"
              aria-hidden="true"
            />
            <blockquote className="absolute right-11 bottom-10 left-11 font-serif text-2xl leading-[1.3] text-white italic">
              {about.quote}
            </blockquote>
          </div>

          <div className="flex flex-col justify-center bg-white px-7 py-12 lg:px-16 lg:py-[76px]">
            <Kicker>{about.kicker}</Kicker>
            <h2 className="mt-4 mb-[18px] text-[clamp(34px,4.2vw,54px)]">
              {about.title}
            </h2>
            <p className="mb-[30px] max-w-[520px] text-muted">{about.text}</p>
            <div className="grid grid-cols-3 gap-x-2 border-t border-line pt-7 sm:gap-x-4">
              {about.stats.map((s) => (
                <div key={s.label} className="min-w-0">
                  <b className="block whitespace-nowrap font-serif text-[clamp(22px,7vw,40px)] leading-[1.1] font-normal tracking-tight">
                    {s.value}
                  </b>
                  <span className="block text-[13px] leading-5 text-muted">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-5 border-t border-line pt-4 text-sm text-muted">
              <span className="font-semibold text-primary">Motto:</span>{" "}
              {about.motto}
              <br />
              <span className="font-semibold text-primary">Core Values:</span>{" "}
              {about.coreValues.join(", ")}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
