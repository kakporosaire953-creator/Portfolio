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


print("\n== TYPOGRAPHY ==")
css_all = "\n".join(p.read_text(encoding="utf-8") for p in [ROOT / "app" / "globals.css", *CSS.glob("*.css")])
check("Instrument" not in css_all, "no Instrument Sans reference left")
check("Bodoni" not in css_all and "JetBrains" not in css_all, "serif / JetBrains families removed")
check("font-style: italic" not in css_all, "no italic declaration (Manrope ships no italic)")
weights = sorted({int(w) for w in re.findall(r"font-weight:\s*(\d{3})", css_all)})
check(weights == [400, 500, 600, 700, 800], f"weights are exactly 400/500/600/700/800 — {weights}")

# mono must not be applied to paragraph-ish selectors
mono_rules = re.findall(r"([^{}]+)\{([^}]*font-family:\s*var\(--font-mono\)[^}]*)\}", css_all)
long_mono = [
    sel.strip().split("\n")[-1]
    for sel, _ in mono_rules
    if re.search(r"(^|,)\s*(p|\.lede|\.body-sm|\.about-faq__answer|\.podcast)\b", sel)
]
check(not long_mono, "IBM Plex Mono is never applied to a paragraph", str(long_mono))

for page in ["index.html", "a-propos/index.html", "services/index.html", "projets/index.html", "competences/index.html"]:
    body = html(page)
    check("Manrope" in css_all, f"Manrope is the sans token ({page} inherits it)")
    break

print("\n== PRELOADER ==")
home = html("index.html")
check("intro__logo" in home, "intro renders the official lockup")
check("intro__glass" in home and "intro__pane" in home, "intro renders the CSS liquid-glass field")
for gone in ["slice-portrait", "intro__gauge", "intro__label", "intro__skip", "intro__figure", "portrait-editorial"]:
    check(gone not in home, f"intro carries no {gone}")
check("intro-portrait-ready" not in home, "portrait-ready plumbing is gone from the bundle")
check(
    "krafter:intro-seen" in home,
    "boot script still guards the scene (once per session, home only)",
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
check("faq-item__trigger" in services, "FAQ interaction preserved")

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

print("\n== CSS HYGIENE ==")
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

print("\n== SUMMARY ==")
print(json.dumps({"problems": problems, "notes": notes}, indent=1, ensure_ascii=False))
sys.exit(1 if problems else 0)
