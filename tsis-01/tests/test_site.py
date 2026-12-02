#!/usr/bin/env python3
"""Focused, dependency-free contract tests for the static portfolio."""

import json
import threading
import unittest
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.request import urlopen


ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"
LOCALES = SITE / "locales"


class QuietHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(SITE), **kwargs)

    def log_message(self, format_string, *args):
        pass


class SiteContractTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server = ThreadingHTTPServer(("127.0.0.1", 0), QuietHandler)
        cls.thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()
        cls.base_url = "http://127.0.0.1:%d" % cls.server.server_address[1]

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()
        cls.thread.join()

    def get_text(self, path):
        with urlopen(self.base_url + path, timeout=5) as response:
            self.assertEqual(response.status, 200)
            return response.read().decode("utf-8")

    def test_entry_page_is_served(self):
        self.assertIn("<main", self.get_text("/"))

    def test_document_declares_utf8_and_title(self):
        html = self.get_text("/")
        html = html.replace("\r\n", "\n")
        self.assertIn('charset="utf-8"', html)
        self.assertIn("<title>Portfolio | UnityFan228337</title>", html)
        self.assertIn('kk: {\n          title: "Жеке портфолио | UnityFan228337"', html)
        self.assertIn('ru: {\n          title: "Личное портфолио | UnityFan228337"', html)
        self.assertIn('en: {\n          title: "Personal portfolio | UnityFan228337"', html)
        self.assertLess(html.index("const metadataByLocale"), html.index('<script src="app.js" defer>'))

    def test_navigation_targets_existing_sections(self):
        html = self.get_text("/")
        self.assertIn('href="#home"', html)
        self.assertIn('href="#contact"', html)
        self.assertIn('id="home"', html)
        self.assertIn('id="contact"', html)

    def test_locale_controls_offer_three_languages(self):
        html = self.get_text("/")
        for locale in ("kk", "ru", "en"):
            self.assertIn('data-locale="%s"' % locale, html)
            self.assertTrue((LOCALES / (locale + ".json")).is_file())

    def test_github_contact_is_the_only_external_destination(self):
        html = self.get_text("/")
        self.assertEqual(html.count('href="https://github.com/UnityFan228337"'), 2)
        self.assertIn('rel="noopener noreferrer"', html)

    def test_locale_dictionaries_have_matching_keys(self):
        dictionaries = [json.loads((LOCALES / (locale + ".json")).read_text(encoding="utf-8"))
                        for locale in ("kk", "ru", "en")]
        self.assertEqual(set(dictionaries[0]), set(dictionaries[1]))
        self.assertEqual(set(dictionaries[1]), set(dictionaries[2]))

    def test_translations_include_navigation_controls_and_metadata(self):
        for locale in ("kk", "ru", "en"):
            messages = json.loads((LOCALES / (locale + ".json")).read_text(encoding="utf-8"))
            for key in ("metaTitle", "metaDescription", "navHome", "navContact",
                        "githubButton", "languageUnavailable", "languageLoadError"):
                self.assertTrue(messages[key].strip(), "%s missing in %s" % (key, locale))

    def test_kazakh_locale_preserves_cyrillic_characters(self):
        text = (LOCALES / "kk.json").read_text(encoding="utf-8")
        for character in "әғқңөүі":
            self.assertIn(character, text)

    def test_layout_has_mobile_breakpoint(self):
        css = (SITE / "styles.css").read_text(encoding="utf-8")
        self.assertIn("@media (max-width: 720px)", css)
        self.assertNotRegex(css, r"(?m)^\s*min-width:\s*320px")

    def test_accessible_landmarks_and_skip_link_exist(self):
        html = self.get_text("/")
        for landmark in ("<header", "<nav", "<main", "<footer"):
            self.assertIn(landmark, html)
        self.assertIn('class="skip-link"', html)

    def test_keyboard_focus_is_visible(self):
        css = (SITE / "styles.css").read_text(encoding="utf-8")
        self.assertIn("a:focus-visible", css)
        self.assertIn("outline:", css)

    def test_no_form_or_remote_script_is_present(self):
        html = self.get_text("/")
        self.assertNotIn("<form", html.lower())
        self.assertIn('src="app.js"', html)
        self.assertNotIn('<script src="http', html.lower())

    def test_private_identifiers_are_not_in_site_source(self):
        for path in SITE.rglob("*"):
            if path.is_file():
                text = path.read_text(encoding="utf-8")
                self.assertNotIn("25B030214", text)
                self.assertNotIn("mailto:", text.lower())

    def test_locale_failure_is_reported_visibly(self):
        html = self.get_text("/")
        app = (SITE / "app.js").read_text(encoding="utf-8")
        self.assertIn('role="alert"', html)
        self.assertIn('status.textContent = languageErrors[locale]', app)
        self.assertIn('console.error("Unable to load locale", error)', app)


if __name__ == "__main__":
    unittest.main(verbosity=2)
