import Button from "@/components/Button";
import Container from "@/components/Container";
import Image from "next/image";
import { Kicker } from "@/components/SectionHead";
import YouTubeVideo from "@/components/YouTubeVideo";
import { news } from "@/lib/content";

export const metadata = {
  title: "News & Media",
  description:
    "Read school stories and explore moments from learning, creativity and community life at Mate Group of Schools.",
};

export default function NewsPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-page">
        <div
          className="pointer-events-none absolute -top-20 right-[4%] h-72 w-72 rounded-full border border-primary/15 md:h-[420px] md:w-[420px]"
          aria-hidden="true"
        />
        <Container className="relative grid gap-12 py-16 md:grid-cols-[1.05fr_0.95fr] md:items-center lg:gap-16 lg:py-24">
          <div>
            <Kicker className="text-primary before:bg-primary">
              News & Media · Life at Mate
            </Kicker>
            <h1 className="mt-5 mb-6 max-w-[680px] text-[clamp(42px,6.4vw,76px)]">
              Stories, ideas{" "}
              <em className="block italic text-primary">
                and moments that matter.
              </em>
            </h1>
            <p className="mb-8 max-w-[570px] text-lg text-muted">
              Take a closer look at learning, creativity and community across
              Early Years, Primary and Secondary School.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href="#latest-stories">Read the latest</Button>
              <Button href="#media-gallery" variant="outline">
                Browse the gallery
              </Button>
            </div>
            <p className="mt-7 text-sm text-muted">
              School stories and upcoming events, all in one place.
            </p>
          </div>
          <div className="relative">
            <YouTubeVideo title="Life at Mate" />
            <p className="mt-3 text-xs text-muted">
              A glimpse into school life at Mate.
            </p>
          </div>
        </Container>
      </section>

      <section id="featured-story" className="scroll-mt-24 bg-white py-16 lg:py-20">
        <Container className="grid gap-9 md:grid-cols-2 md:items-center lg:gap-14">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-line">
            <Image
              src={news.featured.image}
              alt={news.featured.imageAlt}
              fill
              sizes="(max-width: 767px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <article>
            <Kicker className="text-primary before:bg-primary">
              {news.featured.tag}
            </Kicker>
            <p className="mt-5 text-xs font-bold tracking-[0.12em] text-muted uppercase">
              {news.featured.date}
            </p>
            <h2 className="mt-3 mb-4 text-[clamp(32px,4vw,48px)]">
              {news.featured.title}
            </h2>
            <p className="mb-4 text-lg text-muted">{news.featured.text}</p>
            <p className="text-sm text-muted">{news.featured.detail}</p>
          </article>
        </Container>
      </section>

      <section id="latest-stories" className="scroll-mt-24 bg-soft py-16 lg:py-20">
        <Container>
          <div className="mb-9 grid gap-6 md:grid-cols-[1fr_0.8fr] md:items-end">
            <div>
              <Kicker className="text-primary before:bg-primary">
                From around the school
              </Kicker>
              <h2 className="mt-4 max-w-[620px] text-[clamp(34px,4.4vw,54px)]">
                The latest stories.
              </h2>
            </div>
            <p className="max-w-[500px] text-muted md:justify-self-end">
              Everyday learning, student ideas and the people who make up our
              school community.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {news.stories.map((story) => (
              <article
                key={story.title}
                className="overflow-hidden rounded-[22px] border border-line bg-white"
              >
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={story.image}
                    alt={story.imageAlt}
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold tracking-[0.08em] text-primary uppercase">
                    <span>{story.category}</span>
                    <time>{story.date}</time>
                  </div>
                  <h3 className="mt-3 mb-2 text-[22px]">{story.title}</h3>
                  <p className="text-sm text-muted">{story.text}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="media-gallery" className="scroll-mt-24 bg-white py-16 lg:py-20">
        <Container>
          <div className="mb-9 grid gap-6 md:grid-cols-[1fr_0.8fr] md:items-end">
            <div>
              <Kicker className="text-primary before:bg-primary">
                Photos & video
              </Kicker>
              <h2 className="mt-4 max-w-[620px] text-[clamp(34px,4.4vw,54px)]">
                A window into school life.
              </h2>
            </div>
            <p className="max-w-[500px] text-muted md:justify-self-end">
              A growing collection of classroom moments, student projects and
              shared celebrations.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {news.media.map((item) => (
              <figure
                key={item.title}
                className="overflow-hidden rounded-[22px] border border-line bg-white"
              >
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="p-5">
                  <h3 className="mb-1 text-[20px]">{item.title}</h3>
                  <p className="text-sm text-muted">{item.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-primary py-16 text-white lg:py-20">
        <Container className="flex flex-wrap items-center justify-between gap-7">
          <div className="max-w-[680px]">
            <Kicker className="text-accent-light before:bg-accent-light">
              What’s coming up
            </Kicker>
            <h2 className="mt-4 mb-3 text-[clamp(30px,3.8vw,46px)]">
              Be part of the next school moment.
            </h2>
            <p className="text-white/70">
              Check the school calendar for term dates, events and important
              reminders.
            </p>
          </div>
          <Button href="/calendar" variant="outline" className="relative z-10">
            View school calendar
          </Button>
        </Container>
      </section>
    </main>
  );
}
