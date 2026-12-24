#!/usr/bin/env python3
"""Extract every prompt + animated example from the Motion Library site.

Source : https://kittenjam-motion-library.vercel.app
         (canonical domain: https://motion.kittenjam.com)
  index.html / en/        Traditional-Chinese and English home pages
  faq/ , en/faq/          FAQ pages
  fx/<id>/ , en/fx/<id>/  one share page per effect (inline #fx-data)
  data.js                 COMPS / WHENS / USES + ITEMS[] + SOURCES
  data.en.js              EN_COMPS / EN_WHENS / EN_USES / EN_ITEMS —
                          the site's official English data (loaded only
                          by the /en/ pages; merges over data.js)
  fx.js / fx.css          FX[id] implementations + per-effect CSS
  app.js / fx-page.js     home / per-effect page logic

Outputs (repo root, relative to this script's parent folder):
  site/            runnable mirror of the whole site (both languages,
                   FAQ + all per-effect pages), with the clone patches
                   below applied
  prompts.json/.md/.csv        Chinese catalog (site copy format)
  prompts_en.json/.md/.csv     English catalog, from the site's own
                               official English data (data.en.js)
  examples/ , examples_en/     one file per effect and language

Clone patches applied to site/ (this repo's only deviations from
upstream; re-applied on every run — see site/README.md):
  1. The 「我要投稿」 submission form is removed (owner's decision):
     button + dialog + its CSS in the two home pages, and the
     FormSubmit section of app.js. It posted to the original author's
     email; this clone does not collect submissions.
  2. Deployment paths: upstream serves from a domain root and uses
     root-absolute URLs. In the HTML pages they are rewritten to
     relative paths, and i18n.js gains a BASEP prefix (computed from
     the page URL) used by the few root-absolute links/fetches built
     in JS — so the mirror also works under a subpath such as GitHub
     Pages. Canonical/OG/share URLs still point at the upstream
     domain, as upstream designed them. Per-effect og.jpg images are
     not mirrored (social-preview metadata only; the pages reference
     them by absolute upstream URL).

Usage:  python3 tools/extract.py            # fetch live and rebuild
        python3 tools/extract.py --local DIR  # rebuild from a saved
        mirror laid out with the same paths as site/
"""
import ast
import csv
import io
import json
import re
import shutil
import sys
import urllib.request
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

BASE = "https://kittenjam-motion-library.vercel.app"
ROOT = Path(__file__).resolve().parent.parent
PALETTE = "\n配色：請依照網站既有的主題色與風格自行搭配，不要另外指定顏色。"
PALETTE_EN = "\nColors: match the site's existing theme colors and style; don't introduce new colors."

# site-relative path -> upstream URL path ('' = the file itself)
CORE_FILES = {
    "index.html": "",
    "en/index.html": "en/",
    "faq/index.html": "faq/",
    "en/faq/index.html": "en/faq/",
    "data.js": "data.js",
    "data.en.js": "data.en.js",
    "i18n.js": "i18n.js",
    "fav.js": "fav.js",
    "fav.css": "fav.css",
    "fx.js": "fx.js",
    "fx.css": "fx.css",
    "app.js": "app.js",
    "switch.js": "switch.js",
    "switch.css": "switch.css",
    "page.css": "page.css",
    "fx-page.js": "fx-page.js",
    "tracking.js": "tracking.js",
    "popularity.json": "popularity.json",
    "favicon.svg": "favicon.svg",
    "favicon.ico": "favicon.ico",
    "apple-touch-icon.png": "apple-touch-icon.png",
    "og.png": "og.png",
    "guide/kitten.gif": "guide/kitten.gif",
    "guide/kitten.webp": "guide/kitten.webp",
    "guide/kitten-present.gif": "guide/kitten-present.gif",
    "guide/kitten-present.webp": "guide/kitten-present.webp",
    "guide/sheep-run1.webp": "guide/sheep-run1.webp",
    "guide/sheep-run2.webp": "guide/sheep-run2.webp",
    "img/sheep-run1.webp": "img/sheep-run1.webp",
    "img/sheep-run2.webp": "img/sheep-run2.webp",
}


def fetch(url_path: str) -> bytes:
    req = urllib.request.Request(f"{BASE}/{url_path}",
                                 headers={"User-Agent": "motion-library-extract"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def brace_block(text: str, start: int) -> int:
    """Index just past the } matching the { at/after start, string-aware."""
    brace = text.find("{", start)
    i, depth = brace, 0
    in_str = None
    esc = lc = bc = False
    while i < len(text):
        c = text[i]
        nxt = text[i + 1] if i + 1 < len(text) else ""
        if lc:
            if c == "\n":
                lc = False
        elif bc:
            if c == "*" and nxt == "/":
                bc = False
                i += 1
        elif in_str:
            if esc:
                esc = False
            elif c == "\\":
                esc = True
            elif c == in_str:
                in_str = None
        else:
            if c == "/" and nxt == "/":
                lc = True
                i += 1
            elif c == "/" and nxt == "*":
                bc = True
                i += 1
            elif c in ("\"", "'", "`"):
                in_str = c
            elif c == "{":
                depth += 1
            elif c == "}":
                depth -= 1
                if depth == 0:
                    return i + 1
        i += 1
    raise ValueError("unbalanced braces")


# ---------------------------------------------------------------- data

def parse_data(data_js: str):
    def const(name):
        m = re.search(rf"const {name}=", data_js)
        return data_js[m.end():]

    comps = ast.literal_eval(const("COMPS").split("];")[0] + "]")
    whens = ast.literal_eval(const("WHENS").split("];")[0] + "]")
    uses_raw = const("USES").split("};")[0] + "}"
    uses = dict(re.findall(r"(\w+):'([^']*)'", uses_raw))
    items_txt = const("ITEMS")
    items = json.loads(items_txt[items_txt.find("["): items_txt.rfind("];") + 1])
    return comps, whens, uses, items


class _JS:
    """Minimal JS-literal parser: objects/arrays/strings/numbers/bools.

    data.en.js uses unquoted keys, which json.loads cannot read.
    """

    def __init__(self, s):
        self.s, self.i = s, 0

    def ws(self):
        while self.i < len(self.s):
            if self.s[self.i] in " \t\r\n":
                self.i += 1
            elif self.s.startswith("//", self.i):
                j = self.s.find("\n", self.i)
                self.i = len(self.s) if j < 0 else j
            elif self.s.startswith("/*", self.i):
                self.i = self.s.find("*/", self.i) + 2
            else:
                return

    def value(self):
        self.ws()
        c = self.s[self.i]
        if c == "{":
            return self.obj()
        if c == "[":
            return self.arr()
        if c in "\"'":
            return self.string()
        if self.s.startswith("true", self.i):
            self.i += 4
            return True
        if self.s.startswith("false", self.i):
            self.i += 5
            return False
        if self.s.startswith("null", self.i):
            self.i += 4
            return None
        m = re.match(r"-?\d+(?:\.\d+)?", self.s[self.i:])
        self.i += len(m.group(0))
        return float(m.group(0)) if "." in m.group(0) else int(m.group(0))

    def obj(self):
        out = {}
        self.i += 1
        while True:
            self.ws()
            if self.s[self.i] == "}":
                self.i += 1
                return out
            if self.s[self.i] in "\"'":
                key = self.string()
            else:
                m = re.match(r"[A-Za-z_$][\w$]*|\d+", self.s[self.i:])
                key = m.group(0)
                self.i += len(key)
                if key.isdigit():
                    key = int(key)
            self.ws()
            assert self.s[self.i] == ":", self.s[self.i:self.i + 40]
            self.i += 1
            out[key] = self.value()
            self.ws()
            if self.s[self.i] == ",":
                self.i += 1

    def arr(self):
        out = []
        self.i += 1
        while True:
            self.ws()
            if self.s[self.i] == "]":
                self.i += 1
                return out
            out.append(self.value())
            self.ws()
            if self.s[self.i] == ",":
                self.i += 1

    def string(self):
        q = self.s[self.i]
        self.i += 1
        buf = []
        while self.s[self.i] != q:
            c = self.s[self.i]
            if c == "\\":
                n = self.s[self.i + 1]
                if n == "u":
                    buf.append(chr(int(self.s[self.i + 2:self.i + 6], 16)))
                    self.i += 6
                    continue
                buf.append({"n": "\n", "t": "\t", "r": "\r"}.get(n, n))
                self.i += 2
            else:
                buf.append(c)
                self.i += 1
        self.i += 1
        return "".join(buf)


def parse_en(data_en_js: str):
    def const(name):
        m = re.search(rf"const {name}=", data_en_js)
        end = brace_block(data_en_js, m.end())
        return _JS(data_en_js[m.end():end]).value()

    return const("EN_COMPS"), const("EN_WHENS"), const("EN_USES"), const("EN_ITEMS")


def parse_fx(fx_js: str) -> dict:
    out = {}
    for m in re.finditer(r"(?m)^\s*(\d+)\s*\(\s*s\b", fx_js):
        end = brace_block(fx_js, m.start())
        out[int(m.group(1))] = fx_js[m.start():end].strip()
    return out


def parse_css(fx_css: str) -> tuple:
    """Split top-level CSS into statements; map .fx<id> rules + @keyframes."""
    stmts, i, n = [], 0, len(fx_css)
    while i < n:
        while i < n and fx_css[i].isspace():
            i += 1
        if i >= n:
            break
        if fx_css.startswith("/*", i):
            j = fx_css.find("*/", i) + 2
            i = j
            continue
        j = fx_css.find("{", i)
        if j == -1:
            break
        prelude = fx_css[i:j].strip()
        end = brace_block(fx_css, i)
        stmts.append((prelude, fx_css[i:end]))
        i = end
    keyframes, per_id = {}, {}
    for prelude, body in stmts:
        km = re.match(r"@keyframes\s+([\w-]+)", prelude)
        if km:
            keyframes[km.group(1)] = body
            continue
        for fid in {int(x) for x in re.findall(r"\.fx(\d+)(?!\d)", prelude)}:
            per_id.setdefault(fid, []).append(body)
    result = {}
    for fid, rules in per_id.items():
        joined = "\n".join(rules)
        names = set(re.findall(r"animation(?:-name)?\s*:\s*([a-zA-Z_][\w-]*)", joined))
        result[fid] = joined + "".join(
            f"\n{k}" for name in sorted(names) if (k := keyframes.get(name)) and k not in joined
        )
    return result


def slug(en: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", en.lower()).strip("-") or "item"


# ------------------------------------------------------------- patches

def strip_form_css(html: str) -> str:
    """Remove the #sub / #subDlg rules from a home page's inline CSS.

    Line-based: drop rules whose selectors are all #sub/#subDlg, drop
    the two form comment lines, strip #sub selectors out of mixed
    selector lists, and keep the generic mobile input rule that shares
    the button's media query.
    """
    html = re.sub(r"@media \(max-width:760px\)\{#sub\{[^}]*\}\s*",
                  "@media (max-width:760px){", html, count=1)
    out = []
    for line in html.split("\n"):
        s = line.strip()
        if "/* 右下角投稿按鈕與表單 */" in s or s.startswith("/* 手機：按鈕保留文字"):
            continue
        if "/* 投稿按鈕、footer */" in s:
            line = line.replace("/* 投稿按鈕、footer */", "/* footer */")
            s = line.strip()
        if "#sub" in s and "{" in s:
            head, _, rest = s.partition("{")
            sels = [t.strip() for t in head.split(",")]
            if all(t.startswith("#sub") for t in sels):
                # whole line is form CSS (possibly several rules): drop
                chunks = s.split("}")
                if all(not c.strip() or c.strip().split("{")[0].strip().startswith("#sub")
                       or not c.strip() for c in chunks):
                    continue
            else:
                keep = [t for t in sels if not t.startswith("#sub")]
                if len(keep) != len(sels):
                    line = ",".join(keep) + "{" + rest
        out.append(line)
    return "\n".join(out)


def strip_form_html(html: str) -> str:
    html = re.sub(r'<button id="sub"[^>]*>.*?</button>\s*', "", html, flags=re.S)
    html = re.sub(r'<dialog id="subDlg">.*?</dialog>\s*', "", html, flags=re.S)
    return strip_form_css(html)


def relativize(html: str, depth: int) -> str:
    """Rewrite root-absolute src/href/srcset URLs to relative ones."""
    prefix = "../" * depth

    def fix(url: str) -> str:
        if url.startswith("/_vercel/"):
            return url
        path = url[1:]
        return prefix + path if path else (prefix or "./")

    def attr(m):
        return f'{m.group(1)}="{fix(m.group(2))}"'

    html = re.sub(r'(src|href)="(/(?:[^"]*)?)"', attr, html)
    html = re.sub(r'srcset="(/(?:[^"]*)?)"', lambda m: f'srcset="{fix(m.group(1))}"', html)
    return html


BASEP_BLOCK = """
// Clone deployment patch (not upstream): upstream serves from a domain
// root; this copy may live under a subpath (e.g. GitHub Pages), so
// BASEP is the site root's path prefix computed from the current URL.
// Internal links/fetches built in JS use BASEP + LP; LP alone remains
// the language prefix, as upstream designed it.
const BASEP=(()=>{if(typeof location==='undefined')return '';const seg=location.pathname.split('/').filter(s=>s&&!s.endsWith('.html'));let tail=0;if(/^\\d+$/.test(seg[seg.length-1]||'')&&seg[seg.length-2]==='fx')tail=2;else if(seg[seg.length-1]==='faq')tail=1;if(tail&&seg[seg.length-1-tail]==='en')tail++;else if(!tail&&seg[seg.length-1]==='en')tail=1;const root=seg.slice(0,seg.length-tail);return root.length?'/'+root.join('/'):''})();"""


def patch_site(site_dir: Path) -> None:
    # i18n.js: segment-based language detection + BASEP
    p = site_dir / "i18n.js"
    js = p.read_text(encoding="utf-8")
    old_lang = "const LANG=typeof location!=='undefined'&&/^\\/en(\\/|$)/.test(location.pathname)?'en':'zh';"
    assert old_lang in js, "i18n.js LANG line not found"
    js = js.replace(old_lang,
                    "const LANG=typeof location!=='undefined'&&location.pathname.split('/').includes('en')?'en':'zh';")
    anchor = "const LP=LANG==='en'?'/en':'';"
    assert anchor in js, "i18n.js LP line not found"
    js = js.replace(anchor, anchor + BASEP_BLOCK, 1)
    p.write_text(js, encoding="utf-8")

    # app.js: BASEP for card links + popularity fetch; strip the form
    p = site_dir / "app.js"
    js = p.read_text(encoding="utf-8")
    assert 'href="${LP}/fx/${it.id}/"' in js
    js = js.replace('href="${LP}/fx/${it.id}/"', 'href="${BASEP}${LP}/fx/${it.id}/"')
    assert "fetch('/popularity.json'" in js
    js = js.replace("fetch('/popularity.json'", "fetch(BASEP+'/popularity.json'")
    start = js.index("// ===== 右下角投稿")
    end = js.index("// ===== 左下角的迷你我")
    js = js[:start].rstrip() + "\n\n" + js[end:]
    assert "formsubmit" not in js and "subDlg" not in js
    p.write_text(js, encoding="utf-8")

    # fx-page.js: BASEP for the favorites link
    p = site_dir / "fx-page.js"
    js = p.read_text(encoding="utf-8")
    assert 'href="${LP}/?fav-mine"' in js
    js = js.replace('href="${LP}/?fav-mine"', 'href="${BASEP}${LP}/?fav-mine"')
    p.write_text(js, encoding="utf-8")

    # fx.js: root-absolute asset paths inside preview markup (e.g.
    # #348's /img/sheep-run*.webp) get the BASEP prefix
    p = site_dir / "fx.js"
    js = p.read_text(encoding="utf-8")
    if 'src="/' in js:
        js = js.replace('src="/', "src=\"'+BASEP+'/")
        assert 'src="/' not in js
        p.write_text(js, encoding="utf-8")

    # HTML pages: form removal on the two home pages + relative paths
    for html_path in sorted(site_dir.rglob("*.html")):
        depth = len(html_path.parent.relative_to(site_dir).parts) \
            if html_path.parent != site_dir else 0
        text = html_path.read_text(encoding="utf-8")
        if html_path.name == "index.html" and depth <= 1 and "subDlg" in text:
            text = strip_form_html(text)
        text = relativize(text, depth)
        html_path.write_text(text, encoding="utf-8")

    # global sanity: no form anywhere, no root-absolute refs left
    for f in site_dir.rglob("*"):
        if f.is_file() and f.suffix in (".html", ".js"):
            t = f.read_text(encoding="utf-8", errors="ignore")
            assert "formsubmit" not in t, f"form left in {f}"
            assert "subDlg" not in t, f"dialog left in {f}"
    for home in ("index.html", "en/index.html"):
        t = (site_dir / home).read_text(encoding="utf-8")
        assert "#sub" not in t and 'id="sub"' not in t, f"form CSS/markup left in {home}"
    for html_path in site_dir.rglob("*.html"):
        t = html_path.read_text(encoding="utf-8")
        leftovers = [u for u in re.findall(r'(?:src|href)="(/(?:[^"]*)?)"', t)
                     if not u.startswith("/_vercel/")]
        assert not leftovers, f"absolute refs left in {html_path}: {leftovers[:3]}"


# ------------------------------------------------------------ catalogs

def write_catalogs(items, comps, whens, uses, fx, css, lang, en_pack=None):
    """Write prompts{,_en}.json/.md/.csv + examples{,_en}/ for one language."""
    sfx = "_en" if lang == "en" else ""
    if lang == "en":
        en_comps, en_whens, en_uses, en_items = en_pack
        comp_label = {k: en_comps.get(k, v) for k, v, _ in comps}
        when_label = {k: en_whens.get(k, v) for k, v in whens}
        uses_l = {k: en_uses.get(k, v) for k, v in uses.items()}
    else:
        comp_label = {k: v for k, v, _ in comps}
        when_label = dict(whens)
        uses_l = uses
    comp_color = {k: c for k, _, c in comps}

    rows = []
    for it in items:
        m = dict(it)
        if lang == "en":
            e = en_items.get(it["id"], {})
            if e.get("desc"):
                m["desc"] = e["desc"]
            if e.get("tag"):
                m["tag"] = e["tag"]
            if e.get("prompt"):
                m["prompt"] = e["prompt"]
            if e.get("txt") and not it.get("fixed"):
                m["txt"] = e["txt"]
            if e.get("ftxt"):
                m["txt"] = e["ftxt"]
            m["prompt_full"] = f'"{it["en"]}" motion effect: {m["prompt"]}{PALETTE_EN}'
        else:
            m["prompt_full"] = f"「{it['zh']}（{it['en']}）」動態效果：{it['prompt']}{PALETTE}"
        m["example"] = {
            "preview_text": m.get("txt", ""),
            "stage_background": it.get("bg", ""),
            "stage_class": f"fx{it['id']}",
            "fixed_preview_text": bool(it.get("fixed", False)),
            "live_demo": "site/en/index.html" if lang == "en" else "site/index.html",
            "javascript_fx": fx.get(it["id"], ""),
            "css_fx": css.get(it["id"], ""),
            "file": f"examples{sfx}/{it['comp']}/{it['id']:03d}-{slug(it['en'])}.md",
        }
        rows.append(m)

    dataset = {
        "source": BASE + ("/en/" if lang == "en" else "/"),
        "title": "Motion Library" if lang == "en" else "Motion Library 動態收藏",
        "language": lang,
        "author_credit": "Hannah (UI/UX Designer) — see README.md",
        "count": len(rows),
        "components": [{"key": k, "label": comp_label[k], "color": comp_color[k]}
                       for k, _, _ in comps],
        "timings": [{"key": k, "label": when_label[k]} for k, _ in whens],
        "uses": uses_l,
        "palette_suffix_appended_when_copying":
            (PALETTE_EN if lang == "en" else PALETTE).strip(),
        "items": rows,
    }
    (ROOT / f"prompts{sfx}.json").write_text(
        json.dumps(dataset, ensure_ascii=False, indent=2), encoding="utf-8")

    buf = io.StringIO()
    w = csv.writer(buf)
    w.writerow(["id", "zh", "en", "desc", "comp", "comp_label", "when", "when_labels",
                "tech", "style", "uses", "uses_labels", "tag", "preview_text",
                "fixed", "bg", "added", "prompt", "prompt_full", "example_file"])
    for m in rows:
        w.writerow([m["id"], m["zh"], m["en"], m["desc"], m["comp"],
                    comp_label[m["comp"]], "|".join(m["when"]),
                    "|".join(when_label[x] for x in m["when"]), m["tech"],
                    m.get("style", ""), "|".join(m["uses"]),
                    "|".join(uses_l[x] for x in m["uses"]), m.get("tag", ""),
                    m.get("txt", ""), m.get("fixed", False), m.get("bg", ""),
                    m.get("added", ""), m["prompt"], m["prompt_full"],
                    m["example"]["file"]])
    (ROOT / f"prompts{sfx}.csv").write_text(buf.getvalue(), encoding="utf-8")

    def entry_md(m, level=2, example_link=None):
        h = "#" * level
        src = m.get("src") or {}
        if lang == "en":
            lines = [
                f"{h} {m['id']:03d} · {m['en']} — {m['zh']}",
                "", m["desc"], "",
                f"- Component: {comp_label[m['comp']]} (`{m['comp']}`)",
                f"- Timing: {', '.join(when_label[x] for x in m['when'])}",
                f"- Tech: {m['tech']}",
                f"- Uses: {', '.join(uses_l[x] for x in m['uses'])}",
                f"- Style / keywords: {m.get('style', '')}",
                f"- Tag: {m.get('tag', '')}",
                f"- Example text: \"{m.get('txt', '')}\""
                f" (stage background: {m.get('bg', '')}{' — fixed text' if m.get('fixed') else ''})",
                f"- Added: {m.get('added', '')}",
            ]
            if src:
                lines.append(f"- Source: [{src.get('name', '')}]({src.get('url', '')})")
            if example_link:
                lines.append(f"- Full example: [{example_link}]({example_link})")
            lines += ["", "**AI prompt (site copy format):**", "",
                      "```text", m["prompt_full"], "```", ""]
            return "\n".join(lines)
        lines = [
            f"{h} {m['id']:03d} · {m['zh']} — {m['en']}",
            "", m["desc"], "",
            f"- 元件 Component: {comp_label[m['comp']]} (`{m['comp']}`)",
            f"- 時機 Timing: {'、'.join(when_label[x] for x in m['when'])}",
            f"- 技術 Tech: {m['tech']}",
            f"- 情境 Uses: {'、'.join(uses_l[x] for x in m['uses'])}",
            f"- 風格／關鍵字 Style: {m.get('style', '')}",
            f"- 標籤 Tag: {m.get('tag', '')}",
            f"- 範例文字 Example text: 「{m.get('txt', '')}」"
            f"（預覽底色：{m.get('bg', '')}{'，固定文字' if m.get('fixed') else ''}）",
            f"- 收錄日期 Added: {m.get('added', '')}",
        ]
        if src:
            lines.append(f"- 參考來源 Source: [{src.get('name', '')}]({src.get('url', '')})")
        if example_link:
            lines.append(f"- 完整範例 Example: [{example_link}]({example_link})")
        lines += ["", "**AI 提示詞（網站複製格式）:**", "", "```text", m["prompt_full"], "```", ""]
        return "\n".join(lines)

    if lang == "en":
        md = [f"# Motion Library — All {len(rows)} Prompts (English)", "",
              f"Source: {BASE}/en/ · Extracted with `tools/extract.py`. English "
              "text is the site's own official translation (`data.en.js`). "
              "Prompts are shown exactly as the site's \"Copy AI prompt\" button "
              "copies them (raw prompt + the site's palette line). Animated "
              "examples: see `examples_en/` and the runnable copy in `site/en/`.", ""]
    else:
        md = [f"# Motion Library 動態收藏 — All {len(rows)} Prompts", "",
              f"Source: {BASE}/ · Extracted with `tools/extract.py`. "
              "Prompts are shown exactly as the site's 「複製 AI 提示詞」 button copies them "
              "(raw prompt + the site's palette line). Animated examples: see `examples/` "
              "and the runnable copy in `site/`.", ""]
    for key, _label, _c in comps:
        group = [m for m in rows if m["comp"] == key]
        md += [f"## {comp_label[key]} ({key}) — {len(group)}", ""]
        for m in group:
            md.append(entry_md(m, level=3, example_link=m["example"]["file"]))
    (ROOT / f"prompts{sfx}.md").write_text("\n".join(md), encoding="utf-8")

    ex_root = ROOT / f"examples{sfx}"
    for m in rows:
        path = ROOT / m["example"]["file"]
        path.parent.mkdir(parents=True, exist_ok=True)
        if lang == "en":
            body = [entry_md(m, level=1), "## Example implementation", "",
                    f"Preview stage: `<div class=\"stage {m.get('bg', '')} fx{m['id']}\">`, "
                    f"preview text \"{m.get('txt', '')}\". Run it live by opening "
                    "`site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) "
                    f"and searching \"{m['en']}\".", "",
                    f"### JavaScript — `FX[{m['id']}]` from `site/fx.js`", "",
                    "```js", m["example"]["javascript_fx"] or "// (no FX entry found)", "```", "",
                    "Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, "
                    "`ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.", "",
                    f"### CSS — direct `.fx{m['id']}` rules from `site/fx.css`", ""]
            tail = f"Source: {BASE}/en/ — item #{m['id']}"
        else:
            body = [entry_md(m, level=1), "## 範例實作 Example implementation", "",
                    f"Preview stage: `<div class=\"stage {m.get('bg', '')} fx{m['id']}\">`, "
                    f"preview text 「{m.get('txt', '')}」. Run it live by opening "
                    "`site/index.html` (serve the folder, e.g. `python3 -m http.server`) "
                    f"and searching 「{m['zh']}」。", "",
                    f"### JavaScript — `FX[{m['id']}]` from `site/fx.js`", "",
                    "```js", m["example"]["javascript_fx"] or "// (no FX entry found)", "```", "",
                    "Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, "
                    "`ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.", "",
                    f"### CSS — direct `.fx{m['id']}` rules from `site/fx.css`", ""]
            tail = f"Source: {BASE}/ — item #{m['id']}"
        if m["example"]["css_fx"]:
            body += ["```css", m["example"]["css_fx"], "```", ""]
        else:
            body += ["_No dedicated `.fx" + str(m["id"]) + "` rules — this effect is "
                     "driven by its JavaScript above and/or the shared category CSS "
                     "in `site/fx.css`._", ""]
        body += [tail, ""]
        path.write_text("\n".join(body), encoding="utf-8")

    if lang == "en":
        idx = ["# Examples (English) — animated example for every prompt", "",
               f"{len(rows)} effects. Each file holds the full AI prompt (the "
               "site's official English), the preview settings, and the effect's "
               "own `FX[id]` JavaScript (+ its direct CSS) extracted from the "
               "site. The complete runnable demo stays in `../site/en/`.", ""]
        head = "| # | Name | 名稱 | Timing | Tech | Example |"
    else:
        idx = ["# Examples — animated example for every prompt", "",
               f"{len(rows)} effects. Each file holds the full AI prompt, the preview "
               "settings, and the effect's own `FX[id]` JavaScript (+ its direct CSS) "
               "extracted from the site. The complete runnable demo stays in `../site/`.", ""]
        head = "| # | 名稱 | Name | 時機 | 技術 | 範例 |"
    for key, _label, _c in comps:
        group = [m for m in rows if m["comp"] == key]
        idx += [f"## {comp_label[key]} ({key}) — {len(group)}", "",
                head, "|---|------|------|------|------|------|"]
        for m in group:
            rel = m["example"]["file"].split("/", 1)[1]
            if lang == "en":
                idx.append(f"| {m['id']:03d} | {m['en']} | {m['zh']} | "
                           f"{', '.join(when_label[x] for x in m['when'])} | {m['tech']} | "
                           f"[md]({rel}) |")
            else:
                idx.append(f"| {m['id']:03d} | {m['zh']} | {m['en']} | "
                           f"{'、'.join(when_label[x] for x in m['when'])} | {m['tech']} | "
                           f"[md]({rel}) |")
        idx.append("")
    (ex_root / "README.md").write_text("\n".join(idx), encoding="utf-8")
    return rows


# ---------------------------------------------------------------- main

def main() -> None:
    local = None
    if "--local" in sys.argv:
        local = Path(sys.argv[sys.argv.index("--local") + 1])

    def get(rel: str, url: str) -> bytes:
        return (local / rel).read_bytes() if local else fetch(url)

    # data.js first — the fx page list depends on its ids
    data_js = get("data.js", "data.js").decode("utf-8")
    comps, whens, uses, items = parse_data(data_js)
    ids = [it["id"] for it in items]

    tasks = dict(CORE_FILES)
    for i in ids:
        tasks[f"fx/{i}/index.html"] = f"fx/{i}/"
        tasks[f"en/fx/{i}/index.html"] = f"en/fx/{i}/"
    tasks["data.js"] = "data.js"
    if local:
        blobs = {rel: (local / rel).read_bytes() for rel in tasks}
    else:
        with ThreadPoolExecutor(max_workers=10) as ex:
            fetched = list(ex.map(lambda kv: fetch(kv[1]), tasks.items()))
        blobs = dict(zip(tasks.keys(), fetched))
    print(f"fetched {len(blobs)} files")

    site_dir = ROOT / "site"
    readme_stash = None
    if (site_dir / "README.md").exists():
        readme_stash = (site_dir / "README.md").read_bytes()
    for d in (site_dir, ROOT / "examples", ROOT / "examples_en"):
        shutil.rmtree(d, ignore_errors=True)
    if readme_stash is not None:
        site_dir.mkdir(parents=True, exist_ok=True)
        (site_dir / "README.md").write_bytes(readme_stash)
    for rel, blob in blobs.items():
        dest = site_dir / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(blob)
    patch_site(site_dir)

    fx = parse_fx(blobs["fx.js"].decode("utf-8"))
    css = parse_css(blobs["fx.css"].decode("utf-8"))
    en_pack = parse_en(blobs["data.en.js"].decode("utf-8"))

    write_catalogs(items, comps, whens, uses, fx, css, "zh")
    write_catalogs(items, comps, whens, uses, fx, css, "en", en_pack)

    missing_ids = [i for i in range(1, max(ids) + 1) if i not in set(ids)]
    no_fx = [i for i in ids if i not in fx]
    print(f"items={len(items)} fx={len(fx)} css_direct={len(css)}")
    print(f"missing ids on source: {missing_ids}")
    print(f"items without an FX preview: {no_fx}")
    print("by comp:", dict(Counter(it["comp"] for it in items)))
    print("by tech:", dict(Counter(it["tech"] for it in items)))


if __name__ == "__main__":
    main()
