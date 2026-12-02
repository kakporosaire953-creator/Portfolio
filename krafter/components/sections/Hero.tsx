"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";
import dynamic from "next/dynamic";
import { OrbitPoster } from "@/components/svg/OrbitPoster";
import { ArrowRight, ArrowDown } from "@/components/navigation/Glyphs";
import { Magnetic } from "@/components/motion/Magnetic";
import { CinematicReveal } from "@/components/motion/CinematicReveal";
import { ImageDistortion } from "@/components/motion/ImageDistortion";
import { DepthParallax, DepthLayer } from "@/components/motion/DepthParallax";
import { useGsap } from "@/lib/animations/gsap/useGsap";
import { gsap } from "@/lib/animations/gsap/register";
import { useReducedMotion } from "@/lib/utils/useReducedMotion";
import { isIntroPlaying, whenIntroIdle } from "@/lib/utils/introState";
import { asset } from "@/lib/utils/asset";
import { motionBudget } from "@/lib/motion/budget";

/**
 * The 3D orbit is decoration. Importing it statically put Three.js (~600 KB
 * parsed) on the critical path of the busiest page on the site; as a client
 * chunk it is fetched only after the hero is painted, and never at all when
 * the visitor cannot afford it. The SVG poster holds the exact composition in
 * the meantime, so the layout never moves.
 */
const OrbitStage = dynamic(
  () => import("@/components/three/OrbitStage").then((mod) => mod.OrbitStage),
  { ssr: false, loading: () => <OrbitPoster className="hero__orbit" /> },
);

/**
 * Hero.
 *
 * Deliberately sparse: the name, the role, one sentence, two doors and the
 * city. Everything that used to compete here (disciplines, availability,
 * paragraphs, badges) now lives in the sections below, so the first screen can
 * breathe. Whitespace carries the composition.
 */
export function Hero() {
  const { t } = useLocale();
  const reduced = useReducedMotion();
  const scopeRef = useRef<HTMLElement>(null);

  // The budget is a browser-only fact. Reading it during render would make the
  // server and the client disagree about what the hero contains, so the WebGL
  // stage arrives one tick after hydration and the poster holds the frame.
  const [webgl, setWebgl] = useState(true);
  useEffect(() => setWebgl(motionBudget().webgl), []);

  useGsap(
    (scope) => {
      if (reduced) return;

      const lines = scope.querySelectorAll<HTMLElement>("[data-hero-name] .line-mask > span");
      const roleLines = scope.querySelectorAll<HTMLElement>("[data-hero-role] .line-mask > span");
      const statementLines = scope.querySelectorAll<HTMLElement>("[data-hero-statement] .line-mask > span");
      const portrait = scope.querySelector("[data-hero-portrait]");
      const orbit = scope.querySelector("[data-hero-orbit]");
      const ctas = scope.querySelectorAll<HTMLElement>("[data-hero-cta] > *");
      const place = scope.querySelector("[data-hero-place]");
      const rule = scope.querySelector("[data-hero-rule]");

      // immediateRender: false on every `from`: nothing is hidden at creation
      // time, so the copy is readable even if the timeline never gets to play.
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "power3.out", immediateRender: false },
      });

      tl.fromTo(rule, { scaleX: 0 }, { scaleX: 1, duration: 0.85, ease: "power3.inOut" })
        .from(lines, { yPercent: 112, duration: 1.15, stagger: 0.1 }, 0.15)
        .from(roleLines, { yPercent: 110, duration: 0.9 }, 0.5)
        .fromTo(
          portrait,
          { clipPath: "inset(100% 0% 0% 0%)", scale: 1.06 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            duration: 1.35,
            ease: "power3.inOut",
            clearProps: "clipPath,scale",
          },
          0.35,
        )
        .from(orbit, { autoAlpha: 0, scale: 0.94, duration: 1.4 }, 0.3)
        .from(statementLines, { yPercent: 110, duration: 0.95 }, 0.95)
        .from(ctas, { autoAlpha: 0, y: 18, duration: 0.7, stagger: 0.08 }, 1.2)
        .from(place, { autoAlpha: 0, y: 10, duration: 0.6 }, 1.4);

      // While the opening scene is on screen the hero keeps its suspended state
      // (the boot script masks it, GSAP's `from` states are not applied yet), and
      // that covers the whole intro: header, rules, portrait, CTAs. Releasing the
      // mask a beat before the entrance played left a hole — text visible, then
      // jumping, then sliding up. The hero is either suspended or it is entering.
      // The boot script already set `intro-hold` before the first paint; this is
      // the only place that clears it, at the moment the entrance starts.
      const suspended = isIntroPlaying();

      const play = () => {
        document.documentElement.classList.remove("intro-hold");
        // GSAP sleeps its ticker after 120 idle frames. A timeline that is
        // `.play()`ed *after* that sleep never ticks again, and the hero stops
        // mid-entrance with the name half out of its line mask — measured at
        // translateY(89px) and unchanged for twelve seconds. Waking the ticker
        // here makes the entrance start unconditionally.
        gsap.ticker.wake();
        tl.play(0);
      };

      const cancel = suspended ? whenIntroIdle(play) : (play(), () => undefined);
      // Without the opening scene in front, nobody wants to wait two seconds
      // for the copy: the same entrance, just brisker.
      if (!suspended) tl.timeScale(1.7);

      // Desktop only: the portrait and the orbit drift against the pointer,
      // which gives the composition real depth without touching the scroll.
      const mm = gsap.matchMedia();
      mm.add("(hover: hover) and (pointer: fine)", () => {
        if (!portrait || !orbit) return;
        const portraitX = gsap.quickTo(portrait, "x", { duration: 0.9, ease: "power3.out" });
        const portraitY = gsap.quickTo(portrait, "y", { duration: 0.9, ease: "power3.out" });
        const orbitX = gsap.quickTo(orbit, "x", { duration: 1.2, ease: "power3.out" });
        const orbitY = gsap.quickTo(orbit, "y", { duration: 1.2, ease: "power3.out" });

        const onMove = (event: PointerEvent) => {
          const rect = scope.getBoundingClientRect();
          if (rect.bottom < 0) return;
          const nx = (event.clientX - rect.left) / rect.width - 0.5;
          const ny = (event.clientY - rect.top) / rect.height - 0.5;
          portraitX(gsap.utils.clamp(-1, 1, nx) * 16);
          portraitY(gsap.utils.clamp(-1, 1, ny) * 12);
          orbitX(gsap.utils.clamp(-1, 1, nx) * -9);
          orbitY(gsap.utils.clamp(-1, 1, ny) * -7);
        };

        window.addEventListener("pointermove", onMove, { passive: true });
        return () => {
          window.removeEventListener("pointermove", onMove);
          gsap.killTweensOf([portrait, orbit]);
        };
      });

      return () => {
        cancel();
        document.documentElement.classList.remove("intro-hold");
        tl.kill();
        mm.revert();
      };
    },
    [reduced],
    scopeRef,
  );

  return (
    <section className="hero" ref={scopeRef} aria-labelledby="hero-title">
      {/* DEPTH, IN THREE PLANES.
          The blueprint grid is the far plane and drifts against the scroll; the
          orbit sits in the middle; the portrait stays put and answers the
          pointer only. Three speeds in one composition is what reads as space —
          a single element sliding on its own just reads as a bug. */}
      <DepthParallax className="hero__depth" travel={30} pointer={10}>
        <DepthLayer depth={-0.9} className="hero__depth-far">
          <div className="hero__blueprint blueprint" aria-hidden="true" />
        </DepthLayer>
      </DepthParallax>
      <span className="hero__rule" data-hero-rule aria-hidden="true" />

      <div className="shell hero__inner">
        <div className="hero__copy">
          <h1 className="hero__name" id="hero-title" data-hero-name>
            <span className="line-mask hero__name-line">
              <span>{t.hero.firstName}</span>
            </span>{" "}
            <span className="line-mask hero__name-line hero__name-line--serif">
              <span>
                {t.hero.lastName}
                <span className="hero__name-dot" aria-hidden="true">
                  .
                </span>
              </span>
            </span>
          </h1>

          <p className="hero__role" data-hero-role>
            <span className="line-mask">
              <span>{t.hero.role}</span>
            </span>
          </p>

          <p className="hero__statement" data-hero-statement>
            <span className="line-mask">
              <span>{t.hero.statement}</span>
            </span>
          </p>

          <div className="hero__ctas" data-hero-cta>
            <Magnetic>
              <Link href="/projets" className="btn btn--orange">
                {t.common.ctaProjects}
                <ArrowRight size={14} />
              </Link>
            </Magnetic>
            <Link href="/a-propos" className="btn btn--ghost">
              {t.common.ctaAbout}
            </Link>
          </div>

          <p className="hero__place meta" data-hero-place>
            <span className="status-dot" aria-hidden="true" />
            {t.common.location}
          </p>
        </div>

        <div className="hero__visual">
          <DepthParallax className="hero__orbit-depth" travel={22} pointer={14}>
            <DepthLayer depth={0.35}>
              {webgl ? (
                <OrbitStage className="hero__orbit" />
              ) : (
                <OrbitPoster className="hero__orbit" />
              )}
            </DepthLayer>
          </DepthParallax>
          <CinematicReveal variant="aperture" className="hero__portrait-reveal">
            {/* The portrait is the first screen, so it is never masked on
                arrival — but it does answer the pointer. The reveal wrapper is
                a no-op here for that reason: `CinematicReveal` refuses to hide
                anything already inside the viewport. */}
            <figure className="hero__portrait" data-hero-portrait>
              <ImageDistortion strength={0.4} className="hero__portrait-media">
                {/* eslint-disable-next-line @next/next/no-img-element -- hero asset */}
                {/* Two real widths: the 720px file is what a phone actually needs,
                    the 1254px one is for the desktop plate. Smaller LCP payload on
                    mobile without a layout shift, since both are square. */}
                <img
                  src={asset("/images/portrait-hero.jpg")}
                  srcSet={`${asset("/images/portrait-hero-720.jpg")} 720w, ${asset("/images/portrait-hero.jpg")} 1254w`}
                  sizes="(max-width: 767px) 56vw, (max-width: 1023px) 56vw, 420px"
                  alt={t.hero.portraitAlt}
                  width={1254}
                  height={1254}
                  className="hero__portrait-img"
                  fetchPriority="high"
                  decoding="async"
                  data-distort-media
                />
              </ImageDistortion>
            </figure>
          </CinematicReveal>
        </div>
      </div>

      <div className="shell hero__foot">
        <span className="meta hero__scroll-hint">
          {t.hero.scrollHint}
          <span className="hero__scroll-line" aria-hidden="true" />
          <ArrowDown size={12} />
        </span>
      </div>
    </section>
  );
}
