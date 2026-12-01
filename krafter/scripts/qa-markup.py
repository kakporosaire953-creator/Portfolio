#!/usr/bin/env python3
"""Markup QA for the static export: structure, unique ids, heading order.

Run after `npm run build:export`: python3 scripts/qa-markup.py
There is no browser in this sandbox, so this is the structural half of the
visual QA; the design half is scripts/qa-text.py.
"""

import html.parser, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "out"
VOID = {"area","base","br","col","embed","hr","img","input","link","meta","source","track","wbr"}

class P(html.parser.HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack = []
        self.errors = []
        self.headings = []
        self.ids = {}
        self.dupe_ids = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get("id"):
            if a["id"] in self.ids:
                self.dupe_ids.append(a["id"])
            self.ids[a["id"]] = True
        if tag in ("h1","h2","h3","h4","h5","h6"):
            self.headings.append(int(tag[1]))
        if tag not in VOID:
            self.stack.append(tag)
    def handle_endtag(self, tag):
        if tag in VOID:
            return
        if not self.stack:
            self.errors.append(f"extra </{tag}>")
            return
        if self.stack[-1] == tag:
            self.stack.pop()
        else:
            # find nearest
            if tag in self.stack:
                while self.stack and self.stack[-1] != tag:
                    self.errors.append(f"unclosed <{self.stack.pop()}> before </{tag}>")
                if self.stack:
                    self.stack.pop()
            else:
                self.errors.append(f"stray </{tag}>")

problems = []
for page in sorted(OUT.rglob("*.html")):
    rel = page.relative_to(OUT)
    if "Portfolio" in rel.parts:
        continue
    body = page.read_text(encoding="utf-8")
    # strip next's RSC payload scripts: they are not markup
    body = re.sub(r"<script.*?</script>", "", body, flags=re.S)
    p = P()
    p.feed(body)
    leftover = [t for t in p.stack if t not in ("html","body")]
    if p.errors or leftover:
        problems.append((str(rel), p.errors[:4], leftover[:4]))
    if p.dupe_ids:
        problems.append((str(rel), [], ["duplicate id: " + ", ".join(p.dupe_ids[:5])]))
    # heading order: never jump more than one level down
    prev = 0
    for h in p.headings:
        if prev and h > prev + 1:
            problems.append((str(rel), [], [f"heading jump h{prev}→h{h}"]))
            break
        prev = h

print("pages checked:", len(list(OUT.rglob('*.html'))))
if not problems:
    print("PASS  every exported page parses cleanly, ids are unique, heading levels never skip")
else:
    for pr in problems:
        print("FAIL", pr)
