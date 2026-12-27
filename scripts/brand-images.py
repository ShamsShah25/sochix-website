"""Regenerates the share image from the running site.

Usage: npm run build && npm start, then: python3 scripts/brand-images.py http://localhost:3000
Needs Playwright for Python with Chrome.
"""
import pathlib, sys
from playwright.sync_api import sync_playwright

root = pathlib.Path(__file__).resolve().parent.parent
logo = (root / "public/brand/sochix-logo-color.svg").read_text()
with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
    page = browser.new_page(viewport={"width": 1200, "height": 630}, reduced_motion="reduce")
    page.goto(sys.argv[1])
    page.add_style_tag(content="""
      header, main > :not(#home), footer, #home p, #home a { display: none !important }
      #home { height: 630px } #home .shell { padding: 176px 64px 0 !important } #home h1 { font-size: 74px }
      .hero-stage { width: 760px !important; right: -120px !important; left: auto !important; top: 50% !important; position: absolute !important; margin: 0 !important; transform: translateY(-50%) !important }
      #og { position: absolute; left: 64px; top: 64px }
      #og svg { height: 52px }""")
    page.evaluate("m => document.querySelector('#home').insertAdjacentHTML('beforeend', `<div id='og'>${m}</div>`)", logo)
    page.wait_for_timeout(400)
    page.screenshot(path=root / "src/app/opengraph-image.png")
    browser.close()
