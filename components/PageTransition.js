"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const MIN_LOADING_DURATION = 650;
const NAVIGATION_TIMEOUT = 10000;

export default function PageTransition({ children }) {
  const pathname = usePathname();
  const previousPathname = useRef(pathname);
  const navigationStartedAt = useRef(null);
  const timeoutId = useRef(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (previousPathname.current === pathname) return;

    previousPathname.current = pathname;
    navigationStartedAt.current ??= Date.now();
    setIsLoading(true);

    window.clearTimeout(timeoutId.current);
    const remainingDuration = Math.max(
      0,
      MIN_LOADING_DURATION - (Date.now() - navigationStartedAt.current),
    );

    timeoutId.current = window.setTimeout(() => {
      setIsLoading(false);
      navigationStartedAt.current = null;
      timeoutId.current = null;
    }, remainingDuration);
  }, [pathname]);

  useEffect(
    () => () => {
      window.clearTimeout(timeoutId.current);
    },
    [],
  );

  const handleClickCapture = (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const target =
      event.target instanceof Element ? event.target : event.target?.parentElement;
    const anchor = target?.closest("a[href]");

    if (
      !anchor ||
      anchor.hasAttribute("download") ||
      (anchor.target && anchor.target !== "_self")
    ) {
      return;
    }

    const destination = new URL(anchor.href, window.location.href);

    if (
      destination.origin !== window.location.origin ||
      destination.pathname === window.location.pathname
    ) {
      return;
    }

    navigationStartedAt.current = Date.now();
    setIsLoading(true);
    window.clearTimeout(timeoutId.current);
    timeoutId.current = window.setTimeout(() => {
      setIsLoading(false);
      navigationStartedAt.current = null;
      timeoutId.current = null;
    }, NAVIGATION_TIMEOUT);
  };

  return (
    <div onClickCapture={handleClickCapture}>
      {children}
      {isLoading && (
        <div className="page-loader" role="status" aria-live="polite">
          <div className="page-loader__content">
            <div className="page-loader__logo">
              <Image
                src="/images/sch-logo.png"
                alt="Mate Group of Schools"
                width={2169}
                height={725}
                sizes="208px"
                priority
                className="h-auto w-[208px]"
              />
            </div>
            <p className="page-loader__message">Preparing your next chapter</p>
            <div className="page-loader__track" aria-hidden="true">
              <span className="page-loader__progress" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
