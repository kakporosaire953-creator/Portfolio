"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { gsap, registerGsap } from "@/lib/animations/gsap/register";
import { useReducedMotion } from "@/lib/utils/useReducedMotion";
import { setIntroPlaying } from "@/lib/utils/introState";

/**
 * THE KRAFTER — opening scene.
 *
 * Nothing but the official lockup, centred on a liquid glass field. No portrait,
 * no illustration, no percentage, no progress bar, no status line, no label: the
 * mark is the whole message.
 *
 * Timing is deliberately impatient. The scene leaves as soon as the fonts are
 * decided (or after a very short ceiling, whichever comes first), because a
 * preloader that makes a visitor wait is a tax, not a brand moment.
 *
 * Interaction: Escape skips it, it runs once per session on the homepage only
 * (the boot script in app/layout.tsx adds `intro-off` everywhere else), reduced
 * motion never mounts it, and `<noscript>` removes the overlay entirely so the
 * page is readable with JavaScript disabled.
 */

/** ms — the overlay is on screen at most this long before it starts leaving.
 *
 * It was 620, which measured at ~800ms on screen including the fade: fast
 * enough that the scene registered as a flash rather than as an opening. 950
 * keeps it short enough not to tax anyone (and Escape still skips it) while
 * making it something a visitor actually sees. */
const MAX_VISIBLE = 950;
/** ms — hard guarantee that the overlay is removed even if animation never runs. */
const FAILSAFE = 2600;

export function Intro() {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const exitRef = useRef<(() => void) | null>(null);

  const finish = useCallback(() => {
    const root = rootRef.current;
    document.documentElement.classList.remove("no-scroll");
    document.documentElement.classList.remove("intro-active");
    setIntroPlaying(false);
    if (!root) {
      setMounted(false);
      return;
    }
    registerGsap();
    // The tween is the pretty exit; the timeout is the guarantee. The page must
    // never depend on animation frames running.
    window.setTimeout(() => setMounted(false), 900);
    gsap
      .timeline({ onComplete: () => setMounted(false) })
      .to(root.querySelectorAll("[data-intro-mark]"), {
        autoAlpha: 0,
        y: -14,
        duration: 0.34,
        ease: "power2.in",
      })
      .to(
        root,
        {
          autoAlpha: 0,
          duration: 0.42,
          ease: "power2.inOut",
        },
        "-=0.12",
      );
  }, []);

  exitRef.current = finish;

  useEffect(() => {
    // The boot script decides before paint: other routes, a session that has
    // already seen the scene, and reduced motion never mount it.
    if (reduced || document.documentElement.classList.contains("intro-off")) {
      setMounted(false);
      setIntroPlaying(false);
      document.documentElement.classList.remove("intro-active");
      return;
    }

    setIntroPlaying(true);
    document.documentElement.classList.add("no-scroll", "intro-active");

    let exited = false;
    const exit = () => {
      if (exited) return;
      exited = true;
      finish();
    };

    // Two bounded signals, neither of which can hold the visitor:
    //   - fonts settled (the mark is an image, so type only matters for the
    //     homepage underneath, which must not swap under the reveal),
    //   - or the short ceiling, whatever happens.
    let releaseTimer = window.setTimeout(exit, MAX_VISIBLE);
    const release = () => {
      window.clearTimeout(releaseTimer);
      releaseTimer = window.setTimeout(exit, 120);
    };

    if (document.fonts && document.fonts.status !== "loaded") {
      document.fonts.ready.then(release).catch(release);
    } else {
      release();
    }

    const failsafe = window.setTimeout(exit, FAILSAFE);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        exit();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      window.clearTimeout(releaseTimer);
      window.clearTimeout(failsafe);
      document.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("no-scroll", "intro-active");
      // A route change during the scene must never leave the hero waiting.
      setIntroPlaying(false);
    };
    // `finish` is re-created every render (it closes over refs only), so it must
    // not be a dependency: the effect depends on nothing but the reduced-motion
    // preference, and re-running it on every render would restart the scene
    // timers. The ref below is what the Escape handler uses.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  if (!mounted) return null;

  return (
    <div className="intro" ref={rootRef} data-intro role="presentation" aria-hidden="true">
      {/* Pure CSS liquid glass: layered gradients, a soft refraction rim and one
          slow specular drift. No WebGL, no image, nothing to load. */}
      <div className="intro__glass" aria-hidden="true">
        <span className="intro__pane" />
        <span className="intro__caustic" />
        <span className="intro__rim" />
      </div>

      <div className="intro__mark" data-intro-mark>
        <BrandLogo variant="brand" className="intro__logo" decorative />
      </div>

      {/* Without JavaScript the overlay must not exist at all: the page is
          underneath it and has to be readable. */}
      <noscript>
        <style>{`.intro{display:none!important}`}</style>
      </noscript>
    </div>
  );
}
