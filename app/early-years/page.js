import Button from "@/components/Button";
import Container from "@/components/Container";
import Image from "next/image";
import { Kicker } from "@/components/SectionHead";
import YouTubeVideo from "@/components/YouTubeVideo";

export const metadata = {
  title: "Early Years",
  description:
    "Discover a warm, play-based Early Years experience for children aged 2–5 at Mate Group of Schools.",
};

const learningAreas = [
  {
    number: "01",
    title: "Communication & early literacy",
    text: "Stories, songs, conversation, mark-making and a love of books.",
    example: "Picture books, folktales and familiar words from home.",
  },
  {
    number: "02",
    title: "Early maths",
    text: "Build number sense, patterns, shapes and simple problem-solving.",
    example: "Count, sort and compare everyday objects and seeds.",
  },
  {
    number: "03",
    title: "Understanding the world",
    text: "Notice how people, places, nature and materials connect.",
    example: "Explore local plants, weather and community helpers.",
  },
  {
    number: "04",
    title: "Personal & social growth",
    text: "Practise confidence, kindness, independence and cooperation.",
    example: "Take turns, share ideas and care for classroom materials.",
  },
  {
    number: "05",
    title: "Physical development",
    text: "Strengthen balance, coordination and fine-motor control.",
    example: "Movement games, outdoor play, drawing and making.",
  },
  {
    number: "06",
    title: "Creative expression",
    text: "Use imagination to explore music, movement, art and role-play.",
    example: "Make patterns, sing together and create a pretend market.",
  },
];

const dailyRhythm = [
  {
    title: "Welcome & settle in",
    text: "A calm start, greetings and time to feel ready for the day.",
  },
  {
    title: "Circle time",
    text: "Songs, stories, conversation and a look at the day ahead.",
  },
  {
    title: "Guided learning & play",
    text: "Small-group activities and child-led exploration.",
  },
  {
    title: "Move, make & discover",
    text: "Outdoor play, creative work and hands-on investigations.",
  },
  {
    title: "Share & get ready for home",
    text: "Reflect on the day, celebrate effort and prepare to go home.",
  },
];

const activityPhotos = [
  {
    title: "Stories & language",
    text: "A quiet moment with books, conversation and imagination.",
    image: "/images/Stories-1.png",
    imageAlt: "Early Years children enjoying stories and language activities",
  },
  {
    title: "Counting through play",
    text: "Sorting, matching and finding numbers in familiar objects.",
    image: "/images/Counting-1.png",
    imageAlt: "Early Years children practising counting through play",
  },
  {
    title: "Creative little hands",
    text: "Exploring colour, texture, music and making together.",
    image: "/images/Creative-1.png",
    imageAlt: "Early Years children taking part in a creative activity",
  },
];

const localLearning = [
  {
    title: "Our community",
    text: "Market role-play and familiar community helpers bring new words and ideas to life.",
  },
  {
    title: "Stories & songs",
    text: "Nigerian picture books, rhymes and songs help children connect learning with home.",
  },
  {
    title: "Nature around us",
    text: "Children notice local plants, changing weather and ways to care for their environment.",
  },
];

export default function EarlyYearsPage() {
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
              Early Years · Ages 2–5
            </Kicker>
            <h1 className="mt-5 mb-6 max-w-[680px] text-[clamp(42px,6.4vw,76px)]">
              Big discoveries
              <em className="block italic text-primary">start small.</em>
            </h1>
            <p className="mb-8 max-w-[570px] text-lg text-muted">
              A warm, play-based start where children build confidence,
              friendships and a love of learning—one curious question at a
              time.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href="#learning-areas">Explore learning</Button>
              <Button href="/schedule-visit" variant="outline">
                Plan a visit
              </Button>
            </div>
            <p className="mt-7 text-sm text-muted">
              Stories, songs and everyday experiences rooted in Nigerian life.
            </p>
          </div>

          <figure className="relative mx-auto w-full max-w-[500px]">
            <YouTubeVideo
              videoId="C230yIS8g0c"
              title="Early Years"
              aspectRatio="portrait"
              className="mx-auto w-full max-w-[320px] rounded-[26px] shadow-[0_30px_70px_-35px_rgba(12,26,54,0.65)]"
            />
            <figcaption className="mt-3 text-xs text-muted">
              A glimpse into a day in Early Years.
            </figcaption>
          </figure>
        </Container>
      </section>

      <section className="bg-primary py-16 text-white lg:py-20">
        <Container>
          <div className="grid gap-8 border-b border-white/15 pb-9 md:grid-cols-[1fr_0.8fr] md:items-end">
            <div>
              <Kicker className="text-accent-light before:bg-accent-light">
                A caring start
              </Kicker>
              <h2 className="mt-4 max-w-[650px] text-[clamp(34px,4.4vw,54px)]">
                Learning through play, discovery and belonging.
              </h2>
            </div>
            <p className="max-w-[510px] text-white/70 md:justify-self-end">
              Children learn by doing. Caring adults, playful experiences and
              steady routines help each child feel secure enough to explore,
              try new things and grow.
            </p>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {[
              {
                title: "Play with purpose",
                text: "Hands-on play builds language, curiosity and problem-solving.",
              },
              {
                title: "Every child belongs",
                text: "Kind routines help children feel seen, safe and ready to join in.",
              },
              {
                title: "Small steps matter",
                text: "We notice effort and celebrate progress at each child’s pace.",
              },
            ].map((principle, index) => (
              <article
                key={principle.title}
                className="border-t border-accent/70 pt-4"
              >
                <span className="font-serif text-2xl text-accent-light">
                  0{index + 1}
                </span>
                <h3 className="mt-3 mb-2 text-[22px]">{principle.title}</h3>
                <p className="text-sm text-white/65">{principle.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="learning-areas" className="scroll-mt-24 bg-white py-16 lg:py-20">
        <Container>
          <div className="mb-9 grid gap-6 md:grid-cols-[1fr_0.8fr] md:items-end">
            <div>
              <Kicker className="text-primary before:bg-primary">
                What children explore
              </Kicker>
              <h2 className="mt-4 max-w-[620px] text-[clamp(34px,4.4vw,54px)]">
                Growing a little more every day.
              </h2>
            </div>
            <p className="max-w-[500px] text-muted md:justify-self-end">
              A balanced mix of early skills and rich experiences gives
              children many ways to discover what they can do.
            </p>
          </div>
          <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {learningAreas.map((area) => (
              <article
                key={area.number}
                className="border-t border-line pt-4"
              >
                <span className="font-serif text-2xl text-primary">
                  {area.number}
                </span>
                <h3 className="mt-3 mb-2 text-[21px]">{area.title}</h3>
                <p className="mb-3 text-sm text-muted">{area.text}</p>
                <p className="text-xs font-semibold text-primary/75">
                  {area.example}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="day-at-mate" className="scroll-mt-24 bg-soft py-16 lg:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Kicker className="text-primary before:bg-primary">
              A day at Mate
            </Kicker>
            <h2 className="mt-4 mb-5 text-[clamp(34px,4.4vw,54px)]">
              A rhythm children can count on.
            </h2>
            <p className="max-w-[480px] text-muted">
              Familiar routines help children feel at ease while leaving room
              for fresh ideas, active play and quiet moments.
            </p>
            <p className="mt-4 text-xs font-semibold text-muted">
              A sample daily rhythm; activities vary by age and class.
            </p>
          </div>
          <ol className="divide-y divide-primary/10 border-y border-primary/10">
            {dailyRhythm.map((moment, index) => (
              <li
                key={moment.title}
                className="grid gap-2 py-4 sm:grid-cols-[52px_1fr] sm:gap-4"
              >
                <span className="font-serif text-2xl text-primary">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="mb-1 text-[19px]">{moment.title}</h3>
                  <p className="text-sm text-muted">{moment.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-primary py-16 text-white lg:py-20">
        <Container>
          <div className="grid gap-8 border-b border-white/15 pb-8 md:grid-cols-[1fr_0.8fr] md:items-end">
            <div>
              <Kicker className="text-accent-light before:bg-accent-light">
                Rooted in their world
              </Kicker>
              <h2 className="mt-4 max-w-[640px] text-[clamp(34px,4.4vw,54px)]">
                Familiar experiences. New ways to learn.
              </h2>
            </div>
            <p className="max-w-[510px] text-white/70 md:justify-self-end">
              Children connect new ideas to the places, people, stories and
              everyday moments they know.
            </p>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {localLearning.map((example) => (
              <article
                key={example.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <h3 className="mb-2 text-[20px]">{example.title}</h3>
                <p className="text-sm text-white/65">{example.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-page py-16 lg:py-20">
        <Container>
          <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
            <div>
              <Kicker className="text-primary before:bg-primary">
                Moments of discovery
              </Kicker>
              <h2 className="mt-4 text-[clamp(34px,4.4vw,54px)]">
                A peek into early learning.
              </h2>
            </div>
            <p className="max-w-[430px] text-sm text-muted">
              Activity photos will be added here to share the little moments
              that make a big difference.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {activityPhotos.map((photo) => (
              <figure
                key={photo.title}
                className="overflow-hidden rounded-[22px] border border-line bg-white"
              >
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={photo.image}
                    alt={photo.imageAlt}
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="p-5">
                  <h3 className="mb-1 text-[20px]">{photo.title}</h3>
                  <p className="text-sm text-muted">{photo.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-soft py-14 lg:py-16">
        <Container className="flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-[680px]">
            <Kicker className="text-primary before:bg-primary">
              Start a conversation
            </Kicker>
            <h2 className="mt-4 mb-2 text-[clamp(30px,3.8vw,44px)]">
              Let’s make their first school steps joyful.
            </h2>
            <p className="text-sm text-muted">
              Talk with our team about the right Early Years class for your
              child.
            </p>
          </div>
          <Button href="/schedule-visit">Plan a visit</Button>
        </Container>
      </section>
    </main>
  );
}
