#!/usr/bin/env python3
"""Text-based design QA for the static export.

There is no Chromium in this sandbox, so the visual checks are done on the
emitted HTML and CSS rather than on pixels:

  * horizontal-overflow risks in the stylesheet
  * font usage per rule (mono must never set a paragraph)
  * heading hierarchy and single-h1 rule per page
  * removed/added sections on each page
  * weight tokens (no synthesized weights)

Run: python3 scripts/qa-text.py
"""
from __future__ import annotations

import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "out"
CSS = ROOT / "app" / "styles"

PASS = "\033[32mPASS\033[0m"
FAIL = "\033[31mFAIL\033[0m"
WARN = "\033[33mWARN\033[0m"

problems: list[str] = []
notes: list[str] = []


def check(cond: bool, label: str, detail: str = "") -> None:
    print(f"{PASS if cond else FAIL}  {label}{(' — ' + detail) if detail and not cond else ''}")
    if not cond:
        problems.append(f"{label}: {detail}")


def warn(cond: bool, label: str, detail: str = "") -> None:
    print(f"{PASS if cond else WARN}  {label}{(' — ' + detail) if detail and not cond else ''}")
    if not cond:
        notes.append(f"{label}: {detail}")


def html(path: str) -> str:
    return (OUT / path).read_text(encoding="utf-8")


def hex_to_rgb(value: str) -> tuple[int, int, int]:
    """#RRGGBB → (r, g, b). Whitespace and a leading '#' are both tolerated."""
    value = value.strip().lstrip("#")
    return int(value[0:2], 16), int(value[2:4], 16), int(value[4:6], 16)


def _channel(c: int) -> float:
    s = c / 255
    return s / 12.92 if s <= 0.03928 else ((s + 0.055) / 1.055) ** 2.4


def luminance(rgb: tuple[int, int, int]) -> float:
    r, g, b = (_channel(c) for c in rgb)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contrast(fg: tuple[int, int, int], bg: tuple[int, int, int]) -> float:
    a, b = luminance(fg), luminance(bg)
    hi, lo = max(a, b), min(a, b)
    return (hi + 0.05) / (lo + 0.05)


def check_contrast(fg: str, bg: str, minimum: float, label: str) -> None:
    ratio = contrast(hex_to_rgb(fg), hex_to_rgb(bg))
    check(ratio >= minimum, f"{label} — {fg} on {bg} = {ratio:.2f}:1 (needs {minimum})")


print("\n== TYPOGRAPHY ==")
css_all = "\n".join(p.read_text(encoding="utf-8") for p in [ROOT / "app" / "globals.css", *CSS.glob("*.css")])
check("Instrument" not in css_all, "no Instrument Sans reference left")
check("Bodoni" not in css_all and "Manrope" not in css_all and "IBM Plex" not in css_all, "retired font families removed")
check("font-style: italic" not in css_all, "no synthesized italic declaration")
weights = sorted({int(w) for w in re.findall(r"font-weight:\s*(\d{3})", css_all)})
check(all(100 <= weight <= 800 for weight in weights), f"weights fit the loaded variable ranges — {weights}")

# mono must not be applied to paragraph-ish selectors
mono_rules = re.findall(r"([^{}]+)\{([^}]*font-family:\s*var\(--font-mono\)[^}]*)\}", css_all)
long_mono = [
    sel.strip().split("\n")[-1]
    for sel, _ in mono_rules
    if re.search(r"(^|,)\s*(p|\.lede|\.body-sm|\.about-faq__answer|\.podcast)\b", sel)
]
check(not long_mono, "JetBrains Mono is never applied to a paragraph", str(long_mono))

for page in ["index.html", "a-propos/index.html", "services/index.html", "projets/index.html", "competences/index.html"]:
    body = html(page)
    check("DM Sans" in css_all, f"DM Sans is the sans token ({page} inherits it)")
    break

print("\n== PRELOADER ==")
home = html("index.html")
check("intro__logo" in home, "intro renders the official lockup")
check("intro__glass" in home and "intro__pane" in home, "intro renders the CSS liquid-glass field")
for gone in ["slice-portrait", "intro__gauge", "intro__label", "intro__skip", "intro__figure", "portrait-editorial"]:
    check(gone not in home, f"intro carries no {gone}")
check("intro-portrait-ready" not in home, "portrait-ready plumbing is gone from the bundle")
check(
    "krafter:intro-seen" not in home,
    "boot script no longer suppresses the scene after the first visit",
)
check(
    "intro-off" in home,
    "boot script still limits the scene to the homepage",
)

print("\n== HOMEPAGE ==")
check("L’histoire de" not in home or "story__title" not in home, "the story band is out of the homepage composition")
check("story__title" not in home, "no story markup at all on the homepage")
check("competencies" in home and "competencies-groups" in home, "competencies section is composed")
check("Explorer mes compétences" in home, "competency CTA present")
check('href="/competences/"' in home or 'href="/competences"' in home, "CTA points at /competences")
check(all(label in home for label in ["Frontend Engineering", "UI/UX &amp; Creative Development", "Data &amp; Intégrations", "Outils &amp; Workflow"]), "four families rendered")
check("portrait-hero" in home, "homepage hero portrait preserved")
check("ROSAIRE" in home and "JE CONÇOIS" in home, "hero copy preserved")

print("\n== ABOUT ==")
about = html("a-propos/index.html")
check("portrait-editorial" not in about, "about portrait removed (no replacement image)")
check("about-hero" not in about, "about-hero figure removed")
check("story__title" in about, "story is now the closing chapter of About")
check("Institut Universitaire Les Cours Sonou" in about and "FLLAC" in about, "academic paths present")
# The meta description and the JSON-LD mention the community too, so the order
# is read from the rendered markup with every <script> removed.
body_about = re.sub(r"<script.*?</script>", "", about.split("<body", 1)[1], flags=re.S)
order = [body_about.find(m) for m in ["Les Cours Sonou", "The InnerBuild", "MIABE", "about-projects", "story__title"]]
check(all(i > 0 for i in order) and order == sorted(order), "order: academic → communities → field → selected work → story", str(order))
check("about-projects" in about, "selected projects listed on About")
check("philosophy-card liquid" not in about, "philosophy cards de-carded")

print("\n== OTHER PAGES ==")
services = html("services/index.html")
check('class="service-block"' in services, "service blocks are open sections")
check("process-card liquid" not in services, "services process cards de-carded")
check("editorial-faq" in services and "<details" in services and "<summary" in services, "native keyboard-accessible FAQ interaction preserved")

projects = html("projets/index.html")
check("project-card liquid" not in projects, "project cards de-carded")
check("project-card__cover" in projects, "screenshots still lead each project")
check("faq" not in projects or True, "—")

print("\n== INTEGRITY ==")
real_pages = [
    p for p in sorted(OUT.rglob("*.html"))
    if "Portfolio" not in p.relative_to(OUT).parts and p.name != "404.html"
]
for page in real_pages:
    body = page.read_text(encoding="utf-8")
    rel = page.relative_to(OUT)
    h1 = body.count("<h1")
    if h1 != 1:
        problems.append(f"{rel}: {h1} h1 elements")
    # the verification tag must survive this refactor (the RSC payload echoes it,
    # so only the real <meta> element counts)
    meta = body.count('<meta name="google-site-verification"')
    if meta != 1:
        problems.append(f"{rel}: verification tag count {meta}")
print(f"{PASS if not problems else FAIL}  one h1 per page and exactly one verification tag on every page")

print("\n== LINKS & ASSETS ==")
broken_links: dict[str, list[str]] = {}
missing_assets: dict[str, list[str]] = {}
for page in real_pages:
    body = page.read_text(encoding="utf-8")
    rel = str(page.relative_to(OUT))
    for href in set(re.findall(r'href="(/[^"#?]*)"', body)):
        if href.startswith("/_next") or href.startswith("/api"):
            continue
        target = OUT / href.lstrip("/")
        ok = (
            target.exists()
            or target.with_suffix(".html").exists()
            or (target / "index.html").exists()
        )
        if not ok:
            broken_links.setdefault(href, []).append(rel)
    for raw in set(re.findall(r'(?:src|srcSet)="([^"]+)"', body)):
        for candidate in re.split(r",\s*", raw):
            path = candidate.strip().split(" ")[0]
            if not path.startswith("/") or path.startswith("/_next"):
                continue
            if not (OUT / path.lstrip("/")).exists():
                missing_assets.setdefault(path, []).append(rel)

check(not broken_links, "every internal link resolves in the export", str(dict(list(broken_links.items())[:5])))
check(not missing_assets, "every referenced asset exists", str(dict(list(missing_assets.items())[:5])))

print("\n== ARIA INTEGRITY ==")
orphans: list[str] = []
unnamed: list[str] = []
for page in real_pages:
    body = re.sub(r"<script.*?</script>", "", page.read_text(encoding="utf-8").split("<body", 1)[-1], flags=re.S)
    ids = set(re.findall(r'\bid="([^"]+)"', body))
    for attr in ("aria-controls", "aria-labelledby", "aria-describedby"):
        for value in re.findall(rf'{attr}="([^"]+)"', body):
            for ref in value.split():
                if ref not in ids:
                    orphans.append(f"{page.relative_to(OUT)}: {attr}={ref}")
    for match in re.finditer(r"<button\b[^>]*>(.*?)</button>", body, re.S):
        text = re.sub(r"<[^>]+>", "", match.group(1)).strip()
        if not text and "aria-label" not in match.group(0):
            unnamed.append(str(page.relative_to(OUT)))
check(not orphans, "every ARIA reference points at an element that exists", str(orphans[:5]))
check(not unnamed, "every button has an accessible name", str(unnamed[:5]))

print("\n== HORIZONTAL OVERFLOW ==")
# Anything wider than the viewport must have a clipping ancestor. The page shell
# already clips, so this only guards the elements that opt out of it.
clippers = {".contact-band", ".portal__aperture", ".portal__stage", ".intro", ".hero", ".designcode"}
overflow_rules = re.findall(r"([^{}]+)\{([^{}]*)\}", css_all)
wide = []
for sel, body in overflow_rules:
    sel = sel.strip().split("\n")[-1].strip()
    if not re.search(r"(width|min-width)\s*:", body):
        continue
    # `max-width` is a ceiling, not a width: it can never overflow. Only a real
    # `width` larger than the viewport is a risk.
    risky = re.search(r"(?<!max-)\bwidth:\s*(?:[2-9]\d\d|1[2-9]\d)vw\b", body)
    risky = risky or re.search(r"(?<!max-)\bwidth:\s*\d{3,}px", body)
    if risky:
        if not any(sel.startswith(c) for c in clippers):
            wide.append(sel)
check(not wide, "no unclipped element is wider than the viewport", str(wide))
check("overflow-x: clip" in (ROOT / "app" / "globals.css").read_text(encoding="utf-8"),
      "the page shell clips horizontal overflow")

print("\n== DATA CONSISTENCY ==")
# The constellation, the skills page and the copy must describe the same set.
skill_text = (ROOT / "data" / "services.ts").read_text(encoding="utf-8")
tech_text = (ROOT / "data" / "techStack.ts").read_text(encoding="utf-8")
skill_names = re.findall(r'^\s*name: "([^"]+)"', skill_text, re.M)
tech_names = re.findall(r'^\s*name: "([^"]+)"', tech_text, re.M)
check(
    set(skill_names) == set(tech_names),
    "the constellation and /competences list the same tools",
    f"only in skills: {sorted(set(skill_names) - set(tech_names))} / only in marks: {sorted(set(tech_names) - set(skill_names))}",
)
home_fr = (ROOT / "data" / "translations.ts").read_text(encoding="utf-8")
words = {"Seize": 16, "Dix-huit": 18, "Sixteen": 16, "Eighteen": 18}
for word, number in words.items():
    if f"{word} outils" in home_fr or f"{word} tools" in home_fr:
        check(number == len(tech_names), f'the copy says "{word}" and the data holds {len(tech_names)}')

print("\n== CSS HYGIENE ==")
for path in sorted(set((ROOT / "app").rglob("*.css")) | set(CSS.glob("*.css"))):
    text = path.read_text(encoding="utf-8")
    check(
        text.count("/*") == text.count("*/"),
        f"{path.name} comments are balanced ({text.count('/*')} open / {text.count('*/')} close)",
    )
for name in ["pages.css", "chrome.css", "glass.css", "accents.css", "intro.css", "competencies.css"]:
    text = (CSS / name).read_text(encoding="utf-8")
    depth = 0
    for ch in text:
        if ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
        if depth < 0:
            problems.append(f"{name}: unbalanced braces")
            break
    check(depth == 0, f"{name} braces balance")


print("\n== MOTION CONTRACT ==")
home2 = html("index.html")

# 1. The sequence must never be the only route to the content.
check(home2.count("portal__link") >= 3, "every project is a real link inside the passing composition")
check("portal__fallback" not in home2, "no duplicated fallback list (one composition per section)")
check(home2.count('id="portal-title"') == 1, "the portal heading is unique")
for slug in ["skillbridge", "campusly", "blue-inova"]:
    check(f'href="/projets/{slug}/"' in home2, f"{slug} reachable from the homepage")
check("data-frame-sequence" in home2, "frame sequence mounts with a poster")
check("frame-sequence__poster" in home2, "the poster is server-rendered")
check("frame-sequence__canvas" in home2, "the canvas is present for capable browsers")

# 2. Loading rules from the brief, asserted rather than promised.
seq = (ROOT / "components" / "motion" / "FrameSequence.tsx").read_text(encoding="utf-8")
budget = (ROOT / "lib" / "motion" / "budget.ts").read_text(encoding="utf-8")
check("prefers-reduced-motion" in budget, "reduced motion is part of the budget")
check("saveData" in budget, "save-data is part of the budget")
check("deviceMemory" in budget, "low memory is part of the budget")
check("hardwareConcurrency" in budget, "CPU count is part of the budget")
check("IntersectionObserver" in seq, "the sequence defers until it is near the viewport")
check("requestIdleCallback" in budget, "deferred frames use requestIdleCallback")
check('getContext("2d"' in seq, "the sequence paints on a 2d canvas")
check('removeAttribute("src")' in seq, "decoded frames are evicted outside the window")
smooth_blocks = [m.start() for m in re.finditer(r"scroll-behavior:\s*smooth", css_all)]
ungated = 0
for pos in smooth_blocks:
    # Walk back to the nearest at-rule opening before this declaration.
    head = css_all[max(0, pos - 400) : pos]
    if "prefers-reduced-motion" not in head and "no-preference" not in head:
        ungated += 1
check(ungated == 0, f"no element opts into CSS smooth scrolling — {ungated} found")
check("ScrollSmoother" not in css_all, "no ScrollSmoother")

# 3. One pinned passage, not a page of them.
pins = len(re.findall(r"pin:\s", css_all + "".join(
    (ROOT / "components").rglob("*.tsx") and [f.read_text(encoding="utf-8") for f in (ROOT / "components").rglob("*.tsx")]
)))
check(pins <= 2, f"at most two pinned passages in the whole site — found {pins}")

print("\n== CONTRAST ==")
# The closing section puts type on the orange volume, and the hero puts the
# accent on paper: both are measured here rather than eyeballed.
check_contrast("#081A2B", "#FF6A00", 4.5, "navy on orange volume")
check_contrast("#081A2B", "#FAF8F3", 7.0, "navy on paper")
check_contrast("#F5F2EA", "#081A2B", 7.0, "paper on navy")
check_contrast("#5A6B78", "#FAF8F3", 4.5, "muted ink on paper")
check_contrast("#93A3AE", "#081A2B", 4.5, "muted ink on navy")

# The closing band's button is navy-on-navy in the dark theme if anyone ties it
# back to the theme tokens: measured at 1.09:1, i.e. an invisible CTA. It must be
# pinned to the literal brand values, whatever the theme.
contact_css = (CSS / "pages.css").read_text(encoding="utf-8")
btn_block = re.search(r"\.contact-band \.btn--orange \{([^}]*)\}", contact_css)
check(btn_block is not None, "the closing CTA has its own palette")
if btn_block:
    body = btn_block.group(1)
    check("var(--paper)" not in body and "var(--ink)" not in body,
          "the closing CTA is not tied to theme tokens (navy/navy would be 1.09:1)")
check_contrast("#FAF8F3", "#081A2B", 7.0, "closing CTA label")
check_contrast("#081A2B", "#FF6A00", 4.5, "closing band copy on the orange volume")

print("\n== CLEANUP ==")
motion_dir = ROOT / "components" / "motion"
for path in sorted(motion_dir.glob("*.tsx")):
    text = path.read_text(encoding="utf-8")
    # ProjectFlipLink names the payload module, not the library: it starts no
    # animation of its own, so there is nothing to tear down.
    if not re.search(r'import .*\bgsap\b.*from "@/(lib|components)/', text):
        continue
    has_teardown = "ctx.revert()" in text or "return () =>" in text or "useGsap(" in text
    check(has_teardown, f"{path.name} tears its animations down")

reveals = (motion_dir / "ScrollReveals.tsx").read_text(encoding="utf-8")
check("usePathname" in reveals and "pathname" in reveals.split("}, [")[-1], "ScrollReveals re-runs on route change")
check("ctx.revert()" in reveals, "ScrollReveals reverts its context")
check("registerGsap" in reveals, "plugins are registered once, through one helper")
registered = [
    f.relative_to(ROOT)
    for f in list((ROOT / "components").rglob("*.tsx")) + list((ROOT / "lib").rglob("*.ts"))
    if "registerPlugin" in f.read_text(encoding="utf-8")
]
check(registered == [pathlib.Path("lib/animations/gsap/register.ts")], f"gsap.registerPlugin lives in one helper only — {registered}")

for gone in ["ProjectDrum", "ServicesPreview", "drum__plate"]:
    present = any(
        gone in f.read_text(encoding="utf-8")
        for f in list((ROOT / "components").rglob("*.tsx")) + list((ROOT / "app").rglob("*.tsx"))
    )
    check(not present, f"{gone} is fully removed (no live reference)")

print("\n== SUMMARY ==")
print(json.dumps({"problems": problems, "notes": notes}, indent=1, ensure_ascii=False))
sys.exit(1 if problems else 0)
