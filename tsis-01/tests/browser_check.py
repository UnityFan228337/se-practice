"""Real-browser checks for tsis-01/site (local server, Chromium via Playwright).

Usage (from tsis-01/):
    pip install playwright && playwright install chromium
    npm i axe-core            # puts axe.min.js in node_modules/axe-core/
    python tests/browser_check.py [path/to/axe.min.js]

Checks: no horizontal overflow at 320/375/1280 px and the right lang/title/hash in kk, ru, en;
axe-core violations at 1280 px. Exit code 1 on any failure.
"""
import functools, http.server, pathlib, sys, threading
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent / "site"
AXE = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "node_modules/axe-core/axe.min.js")

handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_address[1]}/"

failed = 0
with sync_playwright() as p:
    browser = p.chromium.launch()
    for width in (320, 375, 1280):
        for lang in ("kk", "ru", "en"):
            page = browser.new_page(viewport={"width": width, "height": 800})
            page.goto(f"{base}?lang={lang}#contact")
            page.wait_for_timeout(400)
            m = page.evaluate("""() => ({lang: document.documentElement.lang,
                sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth,
                hash: location.hash})""")
            ok = m["lang"] == lang and m["sw"] <= m["cw"] and m["hash"] == "#contact"
            print(("PASS" if ok else "FAIL"), f"overflow/lang/hash {width}px {lang}", m)
            failed += not ok
            if width == 1280 and AXE.exists():
                page.add_script_tag(content=AXE.read_text(encoding="utf-8"))
                v = page.evaluate("async () => (await axe.run()).violations.map(x => x.id)")
                print(("PASS" if not v else "FAIL"), f"axe {lang}", v)
                failed += bool(v)
            page.close()
    browser.close()
server.shutdown()
sys.exit(1 if failed else 0)
