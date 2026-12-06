import Link from "next/link";
import Logo from "./Logo";
import { site } from "@/lib/site";

const link = "block transition hover:text-accent-light";
export default function Footer() {
  return (
    <footer className="mt-10 bg-primary pt-[72px] pb-[104px] text-[14.5px] text-white/65 lg:pb-9">
      <div className="mx-auto max-w-[1180px] px-7">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <div className="mb-4">
              <Logo />
            </div>
            <p className="max-w-[280px]">
              Nurturing curious minds and confident leaders since 1973.
            </p>
          </div>
          <div className="space-y-2.5">
            <h4 className="mb-4 text-[15px] font-semibold text-white">
              School
            </h4>
            <Link href="/about" className={link}>
              About
            </Link>
            <Link href="/academics" className={link}>
              Academics
            </Link>
            <Link href="/news" className={link}>
              News &amp; Media
            </Link>
          </div>
          <div className="space-y-2.5">
            <h4 className="mb-4 text-[15px] font-semibold text-white">
              Admissions
            </h4>
            <Link href="/admissions#application-process" className={link}>
              How to Apply
            </Link>
            <Link href="/apply-now" className={link}>
              Apply Now
            </Link>
            <Link href="/admissions#fees" className={link}>
              Fees
            </Link>
            <Link href="/schedule-visit" className={link}>
              Campus Tour
            </Link>
          </div>
          <div className="space-y-2.5">
            <h4 className="mb-4 text-[15px] font-semibold text-white">
              Contact
            </h4>
            {site.campuses.map((campus) => (
              <div key={campus.shortName}>
                <p className="font-semibold text-white/85">{campus.shortName}</p>
                <p>{campus.address}</p>
                <a
                  href={`tel:${campus.tel}`}
                  className={link}
                >
                  {campus.phone}
                </a>
              </div>
            ))}
            <a href={`mailto:${site.email}`} className={link}>
              {site.email}
            </a>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 text-[13px]">
          © {site.year} {site.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
