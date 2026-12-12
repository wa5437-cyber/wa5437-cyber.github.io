"""TempoScope DAW 연결 설명서 8쪽(/apps/temposcope/daw-sync/ 와 7개 언어).

원고는 content/daw-sync/<lang>.md (TempoScope 창이 쓴 것, SOURCE.txt 참고). 앱이 이 주소를 사파리로 연다.
- 원고의 〔…〕 는 실기 확인 메모다. 표 칸이 메모뿐이면 「확인 중」, 제목에 붙으면 지우고 그 DAW 아래에 「확인 중」 안내를 단다.
  본문 줄의 메모는 지운다. 그래서 메모가 남아 있는 한 그 DAW 는 공개 쪽에서도 확인 전으로 보인다.
- 앱에서 열리는 쪽이라 결제·구매 안내를 넣지 않고(심사 3.1.1), 꼬리의 판매 사이트 링크도 뺀다(shop=False).
"""
import pathlib
import re

from . import kit
from .kit import esc

SLUG = "temposcope"
PATH = "/apps/temposcope/daw-sync/"
CONTENT = pathlib.Path(__file__).resolve().parent.parent / "content" / "daw-sync"
NOTE_RE = re.compile(r"\s*〔[^〕]*〕")

CHECKING = {
    "ko": "확인 중", "en": "Being checked", "ja": "確認中", "zh-Hans": "确认中",
    "es": "En comprobación", "de": "Wird geprüft", "fr": "En cours de vérification", "pt-BR": "Em verificação",
}
CHECKING_NOTE = {
    "ko": "확인 중입니다. 메뉴 이름은 버전에 따라 다를 수 있습니다.",
    "en": "Still being checked. Menu names may differ by version.",
    "ja": "確認中です。メニュー名はバージョンによって異なる場合があります。",
    "zh-Hans": "仍在确认中。菜单名称可能因版本而异。",
    "es": "Aún en comprobación. Los nombres de los menús pueden variar según la versión.",
    "de": "Wird noch geprüft. Menünamen können je nach Version abweichen.",
    "fr": "Vérification en cours. Les noms des menus peuvent varier selon la version.",
    "pt-BR": "Ainda em verificação. Os nomes dos menus podem variar conforme a versão.",
}
DESCRIPTION = {
    "ko": "TempoScope 를 Ableton Live·Logic Pro·Pro Tools·Studio One 등 DAW 와 잇는 방법: Ableton Link, MIDI 클럭, MTC.",
    "en": "How to connect TempoScope to Ableton Live, Logic Pro, Pro Tools, Studio One and other DAWs: Ableton Link, MIDI Clock and MTC.",
    "ja": "TempoScope を Ableton Live・Logic Pro・Pro Tools・Studio One などの DAW とつなぐ方法(Ableton Link、MIDI クロック、MTC)。",
    "zh-Hans": "如何将 TempoScope 连接到 Ableton Live、Logic Pro、Pro Tools、Studio One 等 DAW：Ableton Link、MIDI 时钟和 MTC。",
    "es": "Cómo conectar TempoScope con Ableton Live, Logic Pro, Pro Tools, Studio One y otras DAW: Ableton Link, reloj MIDI y MTC.",
    "de": "So verbindest du TempoScope mit Ableton Live, Logic Pro, Pro Tools, Studio One und anderen DAWs: Ableton Link, MIDI-Clock und MTC.",
    "fr": "Comment relier TempoScope à Ableton Live, Logic Pro, Pro Tools, Studio One et d’autres DAW : Ableton Link, horloge MIDI et MTC.",
    "pt-BR": "Como conectar o TempoScope ao Ableton Live, Logic Pro, Pro Tools, Studio One e outras DAWs: Ableton Link, MIDI Clock e MTC.",
}
BACK = {
    "ko": "TempoScope 앱 소개", "en": "About the TempoScope app", "ja": "TempoScope アプリの紹介",
    "zh-Hans": "TempoScope 应用介绍", "es": "Sobre la app TempoScope", "de": "Über die TempoScope-App",
    "fr": "À propos de l’app TempoScope", "pt-BR": "Sobre o app TempoScope",
}


LINK_RE = re.compile(r"\[([^\]\n]+)\]\((https://[^)\s]+)\)")


def _bold(text):
    parts = text.split("**")
    if len(parts) % 2 == 0:
        raise ValueError(f"unbalanced ** in: {text}")
    return "".join(f"<strong>{esc(p)}</strong>" if i % 2 else esc(p) for i, p in enumerate(parts))


def _inline(text):
    """**굵게** 와 [글](https://…) 링크만 HTML 로 바꾼다. 나머지는 모두 이스케이프.
    https 가 아닌 링크 모양([글](…))이 남으면 원고 실수로 보고 멈춘다(마크다운이 글자로 새지 않게)."""
    out, pos = [], 0
    for m in LINK_RE.finditer(text):
        out.append(_bold(text[pos:m.start()]))
        out.append(f'<a href="{esc(m.group(2))}" rel="noopener">{esc(m.group(1))}</a>')
        pos = m.end()
    rest = text[pos:]
    if re.search(r"\]\(", rest):
        raise ValueError(f"link must be [text](https://...) in: {text}")
    out.append(_bold(rest))
    return "".join(out)


def _cell(text, lang):
    text = text.strip()
    stripped = NOTE_RE.sub("", text).strip()
    if not stripped and text:          # 칸이 확인 메모뿐이면 「확인 중」
        return esc(CHECKING[lang])
    return _inline(stripped)


def _table(rows, lang):
    split = [[c for c in r.strip().strip("|").split("|")] for r in rows]
    head, body = split[0], [r for r in split[2:]]
    if not re.fullmatch(r"[\s|:-]+", rows[1]):
        raise ValueError("table needs a --- row under the header")
    th = "".join(f'<th scope="col" role="columnheader">{_cell(c, lang)}</th>' for c in head)
    trs = []
    for r in body:
        if len(r) != len(head):
            raise ValueError("table row must have one cell per column")
        cells = []
        for i, (label, value) in enumerate(zip(head, r)):
            tag, attrs = ("th", ' scope="row" role="rowheader"') if i == 0 else ("td", ' role="cell"')
            cells.append(f'<{tag}{attrs}><span class="table-label" aria-hidden="true">{_cell(label, lang)}</span>'
                         f'{_cell(value, lang)}</{tag}>')
        trs.append('<tr role="row">' + "".join(cells) + "</tr>")
    return (f'<table class="section-table" role="table"><thead role="rowgroup"><tr role="row">{th}</tr></thead>'
            f'<tbody role="rowgroup">{"".join(trs)}</tbody></table>')


def render(md, lang):
    """원고(md) → (h1, 본문 구역 HTML 목록). 원고에 쓰는 문법만 받는다: # ## 표 1. - **굵게** 문단."""
    lines = md.splitlines()
    h1, blocks, cur, i = None, [], [], 0

    def flush():
        if cur:
            blocks.append("".join(cur))
            cur.clear()
    while i < len(lines):
        line = lines[i].rstrip()
        if not line.strip():
            i += 1
            continue
        if line.startswith("# "):
            h1 = NOTE_RE.sub("", line[2:]).strip()
        elif line.startswith("## "):
            flush()
            title = line[3:]
            checking = bool(NOTE_RE.search(title))
            cur.append(f"<h2>{_inline(NOTE_RE.sub('', title).strip())}</h2>")
            if checking:
                cur.append(f'<p class="note">{esc(CHECKING_NOTE[lang])}</p>')
        elif line.startswith("|"):
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                rows.append(lines[i])
                i += 1
            cur.append(_table(rows, lang))
            continue
        elif re.match(r"\d+\. ", line) or line.startswith("- "):
            ordered = bool(re.match(r"\d+\. ", line))
            tag, pat = ("ol", r"\d+\. ") if ordered else ("ul", r"- ")
            items = []
            while i < len(lines) and re.match(pat, lines[i]):
                items.append(re.sub(pat, "", lines[i], count=1))
                i += 1
            lis = "".join(f"<li>{_inline(NOTE_RE.sub('', x).strip())}</li>" for x in items)
            cur.append(f'<{tag} class="bullets">{lis}</{tag}>' if tag == "ul" else f"<ol>{lis}</ol>")
            continue
        else:
            cur.append(f"<p>{_inline(NOTE_RE.sub('', line).strip())}</p>")
        i += 1
    flush()
    if not h1:
        raise ValueError("draft needs a '# ' title")
    return h1, blocks


def alts():
    return {lang: kit.url(lang, PATH) for lang in kit.LANGS}


def page(lang):
    md = (CONTENT / f"{lang}.md").read_text(encoding="utf-8")
    h1, blocks = render(md, lang)
    app_href = kit.url(lang, f"/apps/{SLUG}/")
    hero = (f'<section class="hero"><div class="wrap"><h1>{esc(h1)}</h1>'
            f'<p class="sub"><a href="{esc(app_href)}">{esc(BACK[lang])}</a></p></div></section>')
    body = hero + "".join(f'<section class="band"><div class="wrap"><div class="prose-copy">{b}</div></div></section>'
                          for b in blocks)
    path = kit.url(lang, PATH)
    return path, kit.page(lang, path, h1, DESCRIPTION[lang], body, alts(), shop=False)


def build(root):
    made = []
    for lang in kit.LANGS:
        path, html = page(lang)
        kit.write(root, path, html)
        made.append(path)
    return made
