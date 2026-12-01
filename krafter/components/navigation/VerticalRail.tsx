"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems, isActivePath } from "@/data/profile";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { NavGlyph } from "./Glyphs";
import { cn } from "@/lib/utils/cn";

/**
 * Layer B — the right-hand vertical rail.
 *
 * It is visible from 800px up (laptops, zoomed browsers, tablets in landscape)
 * and hidden on phones, where the drawer does the job. Visibility lives in CSS,
 * next to the rail's own rules, so it cannot be lost to a cascade accident.
 * One icon per destination, active state in orange, label on hover/focus,
 * plus a discreet scroll-progress thread.
 */
export function VerticalRail() {
  const { t } = useLocale();
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);

  // No entrance tween here on purpose.
  //
  // This used to be `gsap.from(".rail__item", { autoAlpha: 0 })`, which hides
  // the items at creation and reveals them over 0.55s. The rail is navigation:
  // if that tween is reverted, overwritten or never finishes, the labels stay
  // at opacity 0 and the rail becomes an empty glass pill — which is exactly
  // what happened. A delay before the affordance appears is a bug of its own on
  // a control this small, so the rail simply is there, and the thread (the only
  // decorative part) does the one entrance.

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0);
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return (
    <nav className="rail" aria-label={t.nav.railLabel}>
      <span className="rail__thread" aria-hidden="true">
        <span className="rail__thread-fill" style={{ transform: `scaleY(${progress})` }} />
      </span>
      <ul className="rail__list">
        {navItems.map((item) => {
          const active = isActivePath(pathname, item.href);
          return (
            <li key={item.key} className="rail__item">
              <Link
                href={item.href}
                className={cn("rail__link", active && "is-active")}
                aria-current={active ? "page" : undefined}
                aria-label={t.nav[item.key]}
              >
                <span className="rail__label" aria-hidden="true">
                  {t.nav[item.key]}
                </span>
                <span className="rail__glyph">
                  <NavGlyph name={item.icon} size={19} />
                </span>
                <span className="rail__dot" aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
