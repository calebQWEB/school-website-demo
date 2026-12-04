import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";
import SectionHead from "@/components/SectionHead";
import { programs } from "@/lib/content";

export default function Programs() {
  return (
    <section id="academics" className="py-[72px] lg:py-[110px]">
      <Container>
        <SectionHead
          kicker={programs.kicker}
          title={programs.title}
          text={programs.text}
        />
        <div className="grid gap-7 lg:grid-cols-3">
          {programs.items.map((p) => (
            <div
              key={p.title}
              className="overflow-hidden rounded-[20px] border border-line bg-white transition duration-300 hover:-translate-y-1.5 hover:border-accent hover:shadow-[0_30px_50px_-24px_rgba(8,16,40,0.3)]"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={p.image}
                  alt={p.imageAlt}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="px-[26px] pt-6 pb-[30px] sm:px-[34px]">
                <span className="mb-4 inline-block rounded-full bg-soft px-3.5 py-1.5 text-[13px] font-semibold">
                  {p.age}
                </span>
                <h3 className="mb-2.5 text-[28px]">{p.title}</h3>
                <p className="mb-[22px] text-[15px] text-muted">{p.text}</p>
                <Link
                  href={p.href ?? "/academics"}
                  className="border-b-[1.5px] border-accent pb-0.5 text-sm font-bold"
                >
                  Learn more
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
