import Link from "next/link";

export default function MobileBar() {
  return (
    <div className="fixed right-3 left-3 bottom-[calc(12px+env(safe-area-inset-bottom))] z-40 flex items-center justify-between rounded-full bg-primary/95 py-2 pr-2 pl-[22px] text-[14.5px] font-semibold text-white shadow-xl shadow-primary/40 backdrop-blur-md lg:hidden">
      <span>Visit our school</span>
      <Link
        href="/schedule-visit"
        className="rounded-full bg-linear-160 from-accent-light to-accent px-[22px] py-3 font-bold text-primary"
      >
        Book Tour
      </Link>
    </div>
  );
}
