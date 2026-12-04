import Container from "@/components/Container";
import SectionHead from "@/components/SectionHead";
import YouTubeVideo from "@/components/YouTubeVideo";
import Link from "next/link";
import { news } from "@/lib/content";

export default function NewsEvents() {
  return (
    <section id="news" className="py-[72px] lg:py-[110px]">
      <Container>
        <SectionHead kicker={news.kicker} title={news.title} />
        <div className="grid gap-7 lg:grid-cols-[1.4fr_1fr]">
          <YouTubeVideo
            eyebrow={news.featured.tag}
            title={news.featured.title}
            description={news.featured.text}
            aspectRatio="none"
            overlayTone="black"
            className="min-h-[380px] rounded-[20px]"
          />

          <div className="grid gap-4">
            {news.events.map((e) => (
              <div
                key={e.title}
                className="flex items-center gap-5 rounded-[20px] border border-line bg-white px-[26px] py-6 transition-colors duration-300 hover:border-accent"
              >
                <div className="w-[60px] flex-none text-center leading-[1.1]">
                  <span className="block text-xs font-bold tracking-[0.06em] text-accent">
                    {e.month}
                  </span>
                  <b className="font-serif text-[32px] font-normal">{e.day}</b>
                </div>
                <div>
                  <h3 className="text-xl">{e.title}</h3>
                  <p className="mt-0.5 text-sm text-muted">{e.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-sm font-bold">
          <Link
            href="/news"
            className="border-b border-accent pb-1 transition hover:text-accent"
          >
            Explore news &amp; media
          </Link>
          <Link
            href="/calendar"
            className="border-b border-accent pb-1 transition hover:text-accent"
          >
            View the school calendar
          </Link>
        </div>
      </Container>
    </section>
  );
}
