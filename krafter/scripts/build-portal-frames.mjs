#!/usr/bin/env node
/**
 * Generates the KRAFTER portal sequence — the only image sequence on the site.
 *
 * Why generated and not stock: the sequence has to be THE KRAFTER's own
 * geometry (orange volume, rounded portal, the K as negative space), in the
 * brand's three colours, at a weight the page can afford. A photographed or
 * third-party sequence would be neither.
 *
 * Every frame is a deterministic function of its progress value, so the build
 * is reproducible: same script, same bytes. Pixels are rasterised here with a
 * signed-distance field (exact analytic antialiasing, no supersampling) and
 * encoded to WebP through ImageMagick, which is already required by the
 * repository's tooling.
 *
 * Output:
 *   public/sequence/portal/desktop/p-001.webp … (1280×800)
 *   public/sequence/portal/mobile/p-001.webp  … (720×900)
 *   public/sequence/portal/poster-desktop.webp / poster-mobile.webp
 *
 * Run: node scripts/build-portal-frames.mjs [--frames=48]
 */
import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync, rmSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const app = resolve(here, "..");
const outRoot = join(app, "public", "sequence", "portal");
const tmp = join(app, ".sequence-tmp");

const fArg = process.argv.find((a) => a.startsWith("--frames="));
const FRAMES = fArg ? Number(fArg.split("=")[1]) : 48;

const TIERS = {
  desktop: { w: 1280, h: 800, frames: FRAMES },
  mobile: { w: 720, h: 900, frames: Math.max(24, Math.round(FRAMES * 0.66)) },
};

/* ------------------------------------------------------------------ palette */

const ORANGE = "255,106,0";
const ORANGE_LIGHT = "255,138,42";
const ORANGE_DEEP = "206,79,0";
const NAVY = "8,26,43";
const NAVY_SOFT = "16,44,68";
const PAPER = "250,248,243";

/* ------------------------------------------------------------------- helpers */

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const mix = (a, b, t) => a + (b - a) * t;
const smoothstep = (edge0, edge1, x) => {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

/** Deterministic 2D hash in [-1,1] — the grain that keeps gradients from banding. */
function hash2(x, y, seed) {
  let h = (x * 374761393 + y * 668265263 + seed * 1274126177) | 0;
  h = (h ^ (h >>> 13)) * 1274126177;
  h = h ^ (h >>> 16);
  return ((h & 0xffff) / 0x8000) - 1;
}

/** Signed distance to a rounded box (negative inside). */
function sdRoundBox(px, py, hw, hh, r) {
  const qx = Math.abs(px) - hw + r;
  const qy = Math.abs(py) - hh + r;
  const ox = Math.max(qx, 0);
  const oy = Math.max(qy, 0);
  return Math.sqrt(ox * ox + oy * oy) + Math.min(Math.max(qx, qy), 0) - r;
}

/** Signed distance to a capsule (segment with thickness). */
function sdCapsule(px, py, ax, ay, bx, by, r) {
  const pax = px - ax;
  const pay = py - ay;
  const bax = bx - ax;
  const bay = by - ay;
  const denom = bax * bax + bay * bay || 1;
  const h = clamp01((pax * bax + pay * bay) / denom);
  const dx = pax - bax * h;
  const dy = pay - bay * h;
  return Math.sqrt(dx * dx + dy * dy) - r;
}

/* ------------------------------------------------------------- frame renderer */

/**
 * One frame of the sequence.
 *
 * `p` runs 0 → 1 across the scroll. The story it tells, in order:
 *   1. a small orange disc rests in the navy field, breathing;
 *   2. it stretches into a rounded volume and rises;
 *   3. the volume becomes a portal: a K of negative space opens inside it;
 *   4. light floods the aperture, the portal widens until it is the frame.
 *
 * The rounded corners never disappear: they are the last thing on screen, which
 * is what lets the same shape hand over to the section below.
 */
function renderFrame(p, w, h, seed) {
  const buf = Buffer.allocUnsafe(w * h * 3);
  const aspect = w / h;

  const open = easeInOut(clamp01(p / 0.86));
  const glow = smoothstep(0.18, 0.66, p) * (1 - smoothstep(0.72, 0.99, p) * 0.55);

  /*
   * Portal geometry, in units where y spans [-1, 1] and x spans [-aspect, aspect].
   *
   * A half-extent of `hh` covers `hh` of the frame height; `hw / aspect` covers
   * the same fraction of its width. The seed therefore grows on both axes with
   * the SAME curve: with two different easings the shape spent its first third
   * as a flat orange bar, which read as a loading skeleton, not as a volume
   * opening.
   *
   * The open state stops at 0.90 of the frame on both axes. Filling the frame
   * would push the rounded corners off-screen, and the radius disappearing at
   * the end is the one thing this sequence must not do: the corners are what
   * hand over to the page.
   */
  const hh = mix(0.19, 0.9, open);
  const hw = mix(0.13, 0.9 * aspect, open);
  const radius = mix(0.1, 0.34, open);

  // The K aperture inside the volume grows later than the volume itself.
  const kOpen = easeInOut(clamp01((p - 0.18) / 0.62));
  const kArm = mix(0.004, 0.52, kOpen);

  let i = 0;
  for (let y = 0; y < h; y++) {
    // Screen y [0,1] → [-1,1], origin centre.
    const sy = (y / (h - 1)) * 2 - 1;
    for (let x = 0; x < w; x++) {
      const sx = ((x / (w - 1)) * 2 - 1) * aspect;

      /* ---- the field: navy, warm at the bottom, vignetted ---------------- */
      const vGrad = smoothstep(-1.1, 1.15, sy);
      let r = mix(11, 6, vGrad);
      let g = mix(31, 21, vGrad);
      let b = mix(50, 34, vGrad);

      // A single soft warm halo behind the volume, centred horizontally.
      const halo = Math.exp(-((sx * sx) / 1.15 + (sy + 0.12) * (sy + 0.12) / 1.5) * 1.35);
      r += halo * 26;
      g += halo * 9;
      b += halo * 2;

      /* ---- orbit rings: the constellation's grammar, borrowed once ------ */
      const rr = Math.sqrt(sx * sx + sy * sy);
      for (let ring = 0; ring < 2; ring++) {
        const target = 0.42 + ring * 0.3 + open * (0.55 + ring * 0.18);
        const ringAlpha = 0.13 * (1 - Math.abs(rr - target) / 0.009) * (1 - open * 0.85);
        if (ringAlpha > 0) {
          r += ringAlpha * 90;
          g += ringAlpha * 100;
          b += ringAlpha * 112;
        }
      }

      /* ---- the volume --------------------------------------------------- */
      let kAlpha = 0;
      const dPortal = sdRoundBox(sx, sy + 0.03, hw, hh, radius);
      const portalAlpha = clamp01(0.5 - dPortal * (h / 2));

      if (portalAlpha > 0) {
        // Vertical orange gradient with a lit top edge.
        const grad = clamp01((sy + hh) / (2 * hh || 1));
        let pr = mix(Number(ORANGE_LIGHT.split(",")[0]), Number(ORANGE_DEEP.split(",")[0]), grad);
        let pg = mix(Number(ORANGE_LIGHT.split(",")[1]), Number(ORANGE_DEEP.split(",")[1]), grad);
        let pb = mix(Number(ORANGE_LIGHT.split(",")[2]), Number(ORANGE_DEEP.split(",")[2]), grad);

        // Inner shading: the edge of a rounded volume catches less light.
        const depth = smoothstep(0, 0.34, -dPortal);
        pr *= 0.72 + 0.28 * depth;
        pg *= 0.74 + 0.26 * depth;
        pb *= 0.78 + 0.22 * depth;

        /*
         * The K, as negative space.
         *
         * Geometry is fixed in the volume's own units and only the arm length
         * animates, so the letter never distorts while it opens: a stem, and
         * two arms that grow out of its waist towards the right edge.
         */
        const unit = 2 / h; // one screen pixel, in our units
        const kx = -hw * 0.3;
        const waist = 0.02 * hh;
        const stemTop = -hh * 0.46;
        const stemBot = hh * 0.4;
        // The stroke follows the volume, never the viewport: at the seed state
        // the letter is a hairline, at full open it is a real stem.
        const stroke = Math.min(hw * 0.13, hh * 0.085, unit * (h / 19));

        const armReach = kOpen; // 0 → 1
        const armTipX = mix(kx + stroke * 1.5, kx + hw * 0.68, armReach);
        const armTipUp = mix(waist - stroke, -hh * 0.5, armReach);
        const armTipDown = mix(waist + stroke, hh * 0.46, armReach);

        const dStem = sdCapsule(sx, sy, kx, stemTop, kx, stemBot, stroke);
        const dArmUp = sdCapsule(sx, sy, kx, waist, armTipX, armTipUp, stroke);
        const dArmDown = sdCapsule(sx, sy, kx, waist, armTipX, armTipDown, stroke);
        const dK = Math.min(dStem, dArmUp, dArmDown);
        kAlpha = clamp01(0.5 - dK * (h / 2));

        // Where the K is, the volume becomes depth: the navy field showing
        // through, flat and unlit. No bloom, no seam — the letter is a cut, not
        // a light source, which is the difference between a graphic and an
        // effect.
        const kR = Number(NAVY.split(",")[0]);
        const kG = Number(NAVY.split(",")[1]);
        const kB = Number(NAVY.split(",")[2]);

        pr = mix(pr, kR, kAlpha);
        pg = mix(pg, kG, kAlpha);
        pb = mix(pb, kB, kAlpha);

        r = mix(r, pr, portalAlpha);
        g = mix(g, pg, portalAlpha);
        b = mix(b, pb, portalAlpha);
      }

      /* ---- the last frame is warm paper, ready to hand over -------------- */
      const handoff = smoothstep(0.84, 1, p);
      if (handoff > 0) {
        // kKeep protects the letter: the field returns to paper while the K
        // remains drawn on it, so the sequence ends on the brand mark sitting
        // in exactly the paper the next section is painted with.
        const keep = 1 - kAlpha * 0.94;
        r = mix(r, Number(PAPER.split(",")[0]), handoff * keep);
        g = mix(g, Number(PAPER.split(",")[1]), handoff * keep);
        b = mix(b, Number(PAPER.split(",")[2]), handoff * keep);
      }

      /* ---- grain + vignette -------------------------------------------- */
      const grain = hash2(x, y, (seed + Math.round(p * 1000)) | 0) * 2.6;
      const vig = 1 - 0.24 * smoothstep(0.7, 1.5, Math.sqrt(sx * sx + sy * sy) / aspect);
      buf[i++] = Math.max(0, Math.min(255, (r + grain) * vig)) | 0;
      buf[i++] = Math.max(0, Math.min(255, (g + grain) * vig)) | 0;
      buf[i++] = Math.max(0, Math.min(255, (b + grain) * vig)) | 0;
    }
  }
  return buf;
}

/* --------------------------------------------------------------------- build */

function writePpm(path, w, h, rgb) {
  const header = Buffer.from(`P6\n${w} ${h}\n255\n`, "ascii");
  writeFileSync(path, Buffer.concat([header, rgb]));
}

function encode(ppmPath, webpPath) {
  const res = spawnSync(
    "convert",
    [ppmPath, "-quality", "72", "-define", "webp:method=6", "-define", "webp:alpha-quality=100", webpPath],
    { stdio: "inherit" },
  );
  if (res.status !== 0) throw new Error(`ImageMagick failed on ${webpPath}`);
}

function build() {
  const which = process.env.CONVERT ?? "convert";
  const probe = spawnSync(which, ["-version"], { stdio: "ignore" });
  if (probe.status !== 0) {
    throw new Error("ImageMagick (`convert`) is required to build the sequence: node scripts/build-portal-frames.mjs");
  }

  rmSync(tmp, { recursive: true, force: true });
  mkdirSync(tmp, { recursive: true });

  for (const [tier, spec] of Object.entries(TIERS)) {
    const dir = join(outRoot, tier);
    mkdirSync(dir, { recursive: true });
    const count = spec.frames;
    for (let f = 0; f < count; f++) {
      const p = count === 1 ? 1 : f / (count - 1);
      const rgb = renderFrame(p, spec.w, spec.h, 17 + f);
      const ppm = join(tmp, `${tier}-${String(f + 1).padStart(3, "0")}.ppm`);
      writePpm(ppm, spec.w, spec.h, rgb);
      encode(ppm, join(dir, `p-${String(f + 1).padStart(3, "0")}.webp`));
      rmSync(ppm, { force: true });
    }
    // The poster is frame 1 by definition, so it can never drift from the canvas.
    const poster = join(outRoot, `poster-${tier}.webp`);
    if (existsSync(join(dir, "p-001.webp"))) {
      spawnSync("cp", [join(dir, "p-001.webp"), poster], { stdio: "inherit" });
    }
    console.log(`  ${tier}: ${count} frames at ${spec.w}×${spec.h}`);
  }

  rmSync(tmp, { recursive: true, force: true });
  console.log("portal sequence built →", outRoot);
}

build();
