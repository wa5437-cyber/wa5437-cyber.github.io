import pathlib
import re
import sys
import tempfile
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))
from sitegen import dawsync, kit  # noqa: E402


class RenderTests(unittest.TestCase):
    MD = ("# Title 〔memo〕\n\n## Pick\n| DAW | Link | Status |\n|---|---|---|\n"
          "| Live | ○ | Confirmed |\n| Logic | ○ | 〔12/10〕 |\n\n"
          "## Logic 〔12/10〕\n- Use **MTC**. 〔check menu〕\n\n## Steps\n1. One <b>\n2. Two\n")

    def test_memo_cell_becomes_checking(self):
        h1, blocks = dawsync.render(self.MD, "en")
        html = "".join(blocks)
        self.assertEqual(h1, "Title")
        self.assertIn("Being checked", html)
        self.assertNotIn("〔", html)

    def test_memo_heading_gets_note(self):
        _, blocks = dawsync.render(self.MD, "ko")
        logic = blocks[1]
        self.assertIn("<h2>Logic</h2>", logic)
        self.assertIn(dawsync.CHECKING_NOTE["ko"], logic)
        self.assertIn("<strong>MTC</strong>", logic)

    def test_text_is_escaped(self):
        _, blocks = dawsync.render(self.MD, "en")
        self.assertIn("One &lt;b&gt;", blocks[2])

    def test_https_link_becomes_anchor(self):
        out = dawsync._inline("○ · [공개 자료 기준](https://support.apple.com/en-us/106014) **굵게**")
        self.assertIn('<a href="https://support.apple.com/en-us/106014" rel="noopener">공개 자료 기준</a>', out)
        self.assertIn("<strong>굵게</strong>", out)
        self.assertNotIn("](", out)

    def test_non_https_link_fails(self):
        with self.assertRaises(ValueError):
            dawsync._inline("[x](http://example.com)")

    def test_unbalanced_bold_fails(self):
        with self.assertRaises(ValueError):
            dawsync.render("# T\n\nA **b\n", "en")

    def test_every_language_has_strings(self):
        for d in (dawsync.CHECKING, dawsync.CHECKING_NOTE, dawsync.DESCRIPTION, dawsync.BACK):
            self.assertEqual(set(d), set(kit.LANGS))


class PageTests(unittest.TestCase):
    def test_eight_pages_at_app_addresses(self):
        with tempfile.TemporaryDirectory() as d:
            made = dawsync.build(d)
            self.assertEqual(len(made), 8)
            self.assertIn("/apps/temposcope/daw-sync/", made)
            self.assertIn("/zh-Hans/apps/temposcope/daw-sync/", made)
            for p in made:
                self.assertTrue((pathlib.Path(d) / p.strip("/") / "index.html").exists(), p)

    def test_no_store_link_price_or_memo(self):
        for lang in kit.LANGS:
            _, html = dawsync.page(lang)
            self.assertNotIn("software.mlmusicstudio", html, lang)
            self.assertNotIn("〔", html, lang)
            self.assertIsNone(re.search(r"[₩$€]\s?\d", html), lang)

    def test_other_pages_keep_store_link(self):
        self.assertIn("software.mlmusicstudio", kit.footer("ko"))
        self.assertNotIn("software.mlmusicstudio", kit.footer("ko", shop=False))

    def test_links_back_to_app_page(self):
        _, html = dawsync.page("de")
        self.assertIn('href="/de/apps/temposcope/"', html)


if __name__ == "__main__":
    unittest.main()
