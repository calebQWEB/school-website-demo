"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import Button from "./Button";
import { site } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [desktopAcademicsOpen, setDesktopAcademicsOpen] = useState(false);
  const [mobileAcademicsOpen, setMobileAcademicsOpen] = useState(false);
  const pathname = usePathname();

  const closeMobileMenu = () => {
    setOpen(false);
    setMobileAcademicsOpen(false);
  };

  const isActive = (href) => {
    const hasActiveChild = site.nav.some(
      (item) =>
        item.href === href &&
        item.children?.some((child) =>
          pathname.startsWith(`${child.href.split("#")[0]}/`) ||
          pathname === child.href.split("#")[0],
        ),
    );

    return pathname === href || pathname.startsWith(`${href}/`) || hasActiveChild;
  };

  const linkClass = (href, mobile = false) => {
    const active = isActive(href);
    const activeClass = mobile
      ? "rounded-md bg-soft font-semibold text-primary"
      : "font-semibold text-primary after:scale-x-100";

    return `transition hover:text-primary-light ${
      mobile
        ? `block rounded-md px-3 py-3.5 text-sm font-medium ${active ? activeClass : "text-muted"}`
        : `relative after:absolute after:right-0 after:-bottom-1 after:left-0 after:h-0.5 after:origin-left after:rounded-full after:bg-primary after:transition-transform after:content-[''] ${
            active
              ? activeClass
              : "text-muted after:scale-x-0 hover:after:scale-x-100"
          }`
    }`;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white text-primary">
      <div className="mx-auto flex h-[68px] max-w-[1180px] items-center justify-between px-7 lg:h-[76px]">
        <Logo />

        <nav className="hidden lg:block">
          <ul className="flex items-center gap-[30px] text-sm font-medium">
            {site.nav.map((item) => (
              <li
                key={item.href}
                className="relative"
                onMouseEnter={
                  item.children
                    ? () => setDesktopAcademicsOpen(true)
                    : undefined
                }
                onMouseLeave={
                  item.children
                    ? () => setDesktopAcademicsOpen(false)
                    : undefined
                }
                onBlur={
                  item.children
                    ? (event) => {
                        if (!event.currentTarget.contains(event.relatedTarget)) {
                          setDesktopAcademicsOpen(false);
                        }
                      }
                    : undefined
                }
              >
                {item.children ? (
                  <>
                    <div className="flex items-center gap-1">
                      <Link
                        href={item.href}
                        className={linkClass(item.href)}
                        aria-current={
                          pathname === item.href
                            ? "page"
                            : isActive(item.href)
                              ? "location"
                              : undefined
                        }
                        onClick={() => setDesktopAcademicsOpen(false)}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-label={`Toggle ${item.label} submenu`}
                        aria-haspopup="true"
                        aria-expanded={desktopAcademicsOpen}
                        aria-controls="academics-desktop-submenu"
                        onClick={() => setDesktopAcademicsOpen(true)}
                        className={`grid h-8 w-4 place-items-center transition hover:text-primary-light ${
                          isActive(item.href) ? "text-primary" : "text-muted"
                        }`}
                      >
                        <svg
                          viewBox="0 0 12 12"
                          className={`h-3 w-3 transition-transform ${
                            desktopAcademicsOpen ? "rotate-180" : ""
                          }`}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          aria-hidden="true"
                        >
                          <path d="m2 4 4 4 4-4" />
                        </svg>
                      </button>
                    </div>
                    <ul
                      id="academics-desktop-submenu"
                      className={`absolute top-full left-0 z-50 w-60 pt-2 ${
                        desktopAcademicsOpen ? "block" : "hidden"
                      }`}
                    >
                      <li className="rounded-2xl border border-line bg-white py-2 text-primary shadow-xl">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setDesktopAcademicsOpen(false)}
                            aria-current={
                              pathname === child.href ? "page" : undefined
                            }
                            className={`block px-4 py-2.5 text-sm transition hover:bg-soft hover:text-primary ${
                              pathname === child.href
                                ? "bg-soft font-semibold text-primary"
                                : "text-muted"
                            }`}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </li>
                    </ul>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={linkClass(item.href)}
                    aria-current={
                      pathname === item.href
                        ? "page"
                        : isActive(item.href)
                          ? "location"
                          : undefined
                    }
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <Button href="/schedule-visit" variant="outline" size="sm">
            Schedule a Visit
          </Button>
          <Button href="/apply-now" size="sm">
            Apply Now
          </Button>
        </div>

        <button
          className="lg:hidden"
          onClick={() => {
            setOpen((isOpen) => !isOpen);
            setMobileAcademicsOpen(false);
          }}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-7 w-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-line px-7 pb-6 lg:hidden">
          <ul className="flex flex-col py-2">
            {site.nav.map((item) => (
              <li key={item.href} className="border-b border-line">
                {item.children ? (
                  <>
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={closeMobileMenu}
                        className={linkClass(item.href, true)}
                        aria-current={
                          pathname === item.href
                            ? "page"
                            : isActive(item.href)
                              ? "location"
                              : undefined
                        }
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-label={`Toggle ${item.label} links`}
                        aria-haspopup="true"
                        aria-expanded={mobileAcademicsOpen}
                        aria-controls="academics-mobile-submenu"
                        onClick={() =>
                          setMobileAcademicsOpen((isOpen) => !isOpen)
                        }
                        className="grid h-10 w-10 place-items-center text-primary"
                      >
                        <svg
                          viewBox="0 0 12 12"
                          className={`h-3.5 w-3.5 transition-transform ${
                            mobileAcademicsOpen ? "rotate-180" : ""
                          }`}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          aria-hidden="true"
                        >
                          <path d="m2 4 4 4 4-4" />
                        </svg>
                      </button>
                    </div>
                    <ul
                      id="academics-mobile-submenu"
                      className={`mb-3 ml-3 border-l border-line pl-4 ${
                        mobileAcademicsOpen ? "block" : "hidden"
                      }`}
                    >
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={closeMobileMenu}
                            aria-current={
                              pathname === child.href ? "page" : undefined
                            }
                            className={`block rounded-md px-3 py-2.5 text-sm transition hover:bg-soft hover:text-primary ${
                              pathname === child.href
                                ? "bg-soft font-semibold text-primary"
                                : "text-muted"
                            }`}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    onClick={closeMobileMenu}
                    className={linkClass(item.href, true)}
                    aria-current={
                      pathname === item.href
                        ? "page"
                        : isActive(item.href)
                          ? "location"
                          : undefined
                    }
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-4 flex gap-3">
            <Button
              href="/schedule-visit"
              variant="outline"
              size="sm"
              onClick={closeMobileMenu}
            >
              Schedule a Visit
            </Button>
            <Button href="/apply-now" size="sm" onClick={closeMobileMenu}>
              Apply Now
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
