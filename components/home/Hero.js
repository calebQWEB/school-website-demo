import Button from "@/components/Button";
import SchoolCalendar from "@/components/home/SchoolCalendar";

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden text-white"
      style={{
        background:
          "radial-gradient(900px 600px at 78% 40%, var(--color-primary-glow) 0%, transparent 60%), linear-gradient(180deg, var(--color-primary) 0%, var(--color-primary-light) 100%)",
      }}
    >
      <div className="mx-auto grid max-w-[1180px] items-center gap-5 px-7 pt-12 pb-[110px] lg:grid-cols-[1.1fr_0.9fr] lg:pt-14 lg:pb-[120px]">
        <div>
          <div className="rise mb-6 flex items-center gap-4 text-[clamp(14px,2vw,18px)] font-medium text-accent-light before:h-px before:w-12 before:bg-accent before:content-['']">
            Christian values. Moral and spiritual growth.
          </div>
          <h1
            className="rise mb-6 text-[clamp(46px,11.5vw,112px)] tracking-[-0.03em] lg:text-[clamp(64px,7vw,92px)]"
            style={{ animationDelay: "0.1s" }}
          >
            Curiosity today.
            <em className="block italic text-accent-light">
              Capability tomorrow.
            </em>
          </h1>
          <p
            className="rise mb-7 max-w-[660px] text-[clamp(18px,2.7vw,24px)] text-white/70"
            style={{ animationDelay: "0.2s" }}
          >
            An international curriculum with Christian moral and spiritual
            emphasis, social values and a love of Nigeria. Children from all
            backgrounds are welcome.
          </p>
          <div
            className="rise flex flex-wrap gap-4"
            style={{ animationDelay: "0.3s" }}
          >
            <Button href="/academics" size="hero">
              Explore Our School
            </Button>
            <Button href="/schedule-visit" variant="ghost" size="hero">
              Book a Campus Visit
            </Button>
          </div>
        </div>

        <div
          className="rise mt-4 w-full max-w-[470px] lg:mt-0 lg:justify-self-end"
          style={{ animationDelay: "0.3s" }}
        >
          <SchoolCalendar />
        </div>
      </div>
    </section>
  );
}
