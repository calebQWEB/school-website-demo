import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      aria-label="Mate Group of Schools home"
      className="inline-flex items-center rounded-md bg-white p-1"
    >
      <Image
        src="/images/sch-logo.png"
        alt="Mate Group of Schools"
        width={2169}
        height={725}
        sizes="(max-width: 639px) 150px, 162px"
        className="h-[50px] w-[150px] object-contain sm:h-[54px] sm:w-[162px]"
        priority
      />
    </Link>
  );
}
