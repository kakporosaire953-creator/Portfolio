#!/usr/bin/env python3
"""Audit actual exported HTML, without network or third-party dependencies.
Run after npm run build:export. Fails on broken SEO contracts, not ranking guesses.
"""
import json
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
import sys
from urllib.parse import unquote, urlsplit
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1] / "out"
errors = []


def check(ok, message):
    if not ok:
        errors.append(message)


class Page(HTMLParser):
    def __init__(self, text):
        super().__init__(convert_charrefs=True)
        self.meta = {}
        self.canonical = []
        self.resources = []
        self.anchors = []
        self.ids = set()
        self.h1 = 0
        self.title = ""
        self.in_title = False
        self.in_json = False
        self.buffer = ""
        self.graphs = []
        self.feed(text)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get("id"):
            self.ids.add(a["id"])
        if tag == "html":
            check(a.get("lang") == "fr", "HTML source must declare its actual default language (fr)")
        if tag == "h1":
            self.h1 += 1
        if tag == "title":
            self.in_title = True
        if tag == "meta":
            key = a.get("name", a.get("property", ""))
            self.meta.setdefault(key, []).append(a.get("content", ""))
        if tag == "link":
            if a.get("rel") == "canonical":
                self.canonical.append(a.get("href", ""))
            elif a.get("rel") in ("stylesheet", "icon", "apple-touch-icon"):
                self.resources.append(a.get("href", ""))
        if tag == "a":
            self.anchors.append(a.get("href", ""))
        if tag in ("img", "script") and a.get("src"):
            self.resources.append(a["src"])
        if tag == "img":
            check("alt" in a, f"Missing image alt: {a.get('src')}")
            check(bool(a.get("width") and a.get("height")), f"Image dimensions missing: {a.get('src')}")
        if tag == "script" and a.get("type") == "application/ld+json":
            self.in_json = True
            self.buffer = ""

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        if tag == "script" and self.in_json:
            try:
                self.graphs.append(json.loads(self.buffer))
            except ValueError:
                errors.append("Invalid JSON-LD")
            self.in_json = False

    def handle_data(self, data):
        if self.in_title:
            self.title += data
        if self.in_json:
            self.buffer += data


def local_file(url):
    path = unquote(urlsplit(url).path).lstrip("/")
    target = ROOT / path
    return target / "index.html" if target.is_dir() else target


def main():
    if not (ROOT / "index.html").exists():
        sys.exit("Missing export: run npm run build:export first")
    ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    sitemap = ET.parse(ROOT / "sitemap.xml")
    urls = [e.text for e in sitemap.findall("s:url/s:loc", ns)]
    check(len(urls) == len(set(urls)), "Duplicate sitemap URLs")
    origin = urlsplit(urls[0]).netloc
    check(urlsplit(urls[0]).scheme == "https", "Canonical origin must use HTTPS")
    pages = {}
    titles = []
    descriptions = []
    for f in sorted(ROOT.rglob("*.html")):
        if "Portfolio" in f.relative_to(ROOT).parts:
            continue  # Legacy redirect stubs, not content pages.
        page = Page(f.read_text())
        pages[f] = page
        route = "/" + f.relative_to(ROOT).as_posix().removesuffix("index.html")
        robots = ",".join(page.meta.get("robots", [])).lower().split(",")
        robots = {v.strip() for v in robots}
        check(not {"index", "noindex"}.issubset(robots), f"Contradictory robots: {route}")
        check(page.h1 == 1, f"Expected one h1: {route} ({page.h1})")
        check(bool(page.title.strip()), f"Missing title: {route}")
        check(bool(page.meta.get("description")), f"Missing description: {route}")
        if "404" in route:
            check("noindex" in robots, f"404 must be noindex: {route}")
            check(not page.canonical, f"404 must not canonicalize to home: {route}")
        elif "noindex" not in robots:
            canonical = f"https://{origin}{route}"
            check(page.canonical == [canonical], f"Wrong canonical: {route}: {page.canonical}")
            check(canonical in urls, f"Indexable page absent from sitemap: {route}")
            check(page.meta.get("og:url") == [canonical], f"Wrong OG URL: {route}")
            check(page.meta.get("og:title") == [page.title], f"OG title mismatch: {route}")
            check(page.meta.get("twitter:card") == ["summary_large_image"], f"Missing social card: {route}")
            check(bool(page.graphs), f"Missing structured data: {route}")
            titles.append(page.title)
            descriptions.extend(page.meta.get("description", []))
        for url in page.resources + page.anchors + page.meta.get("og:image", []) + page.meta.get("twitter:image", []):
            parsed = urlsplit(url)
            if url.startswith("/") or parsed.netloc == origin:
                target = local_file(url)
                check(target.exists(), f"Broken internal URL in {route}: {url}")
    for label, values in (("title", titles), ("description", descriptions)):
        check(all(n == 1 for n in Counter(values).values()), f"Duplicate indexable {label}")
    for url in urls:
        f = local_file(url)
        check(f in pages, f"Sitemap URL has no page: {url}")
        if f in pages:
            check(not any("noindex" in r for r in pages[f].meta.get("robots", [])), f"Noindex URL in sitemap: {url}")
    for image in sitemap.findall(".//{http://www.google.com/schemas/sitemap-image/1.1}loc"):
        check(local_file(image.text).exists(), f"Broken sitemap image: {image.text}")
    for f, page in pages.items():
        for url in page.anchors:
            parsed = urlsplit(url)
            if parsed.fragment and (not parsed.netloc or parsed.netloc == origin) and parsed.scheme in ("", "https"):
                target = local_file(url) if parsed.path else f
                if target in pages:
                    check(unquote(parsed.fragment) in pages[target].ids, f"Broken anchor in {f.relative_to(ROOT)}: {url}")
    if errors:
        print("\n".join(f"FAIL: {e}" for e in sorted(set(errors))))
        sys.exit(1)
    print(f"PASS: {len(pages)} HTML files, {len(urls)} unique sitemap URLs; metadata, robots, social cards, JSON-LD, links, images and anchors.")


if __name__ == "__main__":
    main()
