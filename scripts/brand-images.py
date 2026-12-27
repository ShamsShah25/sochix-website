"""Regenerates the share image, logo and touch icon from the running site.

Usage: npm run build && npm start, then: python3 scripts/brand-images.py http://localhost:3000
Needs Playwright for Python with Chrome.
"""
import pathlib, sys
from playwright.sync_api import sync_playwright

root = pathlib.Path(__file__).resolve().parent.parent
mark = (root / "src/app/icon.svg").read_text()
with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
    page = browser.new_page(viewport={"width": 1200, "height": 630}, reduced_motion="reduce")
    page.goto(sys.argv[1])
    page.add_style_tag(content="""
      header, main > :not(#home), footer, #home p, #home a { display: none !important }
      #home { height: 630px } #home .shell { padding: 170px 64px 0 } #home h1 { font-size: 78px }
      .hero-band { --s: 760px !important } .hero-weave { left: 83% !important; bottom: 20px !important }
      #og { position: absolute; left: 64px; top: 56px; display: flex; gap: 16px; align-items: center; font-size: 44px; font-weight: 700; letter-spacing: -.03em }
      #og svg { width: 60px }""")
    page.evaluate("m => document.querySelector('#home').insertAdjacentHTML('beforeend', `<div id='og'>${m}SochiX</div>`)", mark)
    page.wait_for_timeout(400)
    page.screenshot(path=root / "src/app/opengraph-image.png")
    for name, size, pad in [("src/app/apple-icon.png", 180, 26), ("public/logo.png", 512, 56)]:
        page.set_viewport_size({"width": size, "height": size})
        page.set_content(f"<body style='margin:0;background:#fff;padding:{pad}px;box-sizing:border-box'>{mark}</body>")
        page.screenshot(path=root / name)
    browser.close()
